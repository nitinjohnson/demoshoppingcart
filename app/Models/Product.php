<?php

namespace App\Models;

use App\Jobs\SendLowStockNotification;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'description',
        'price',
        'stock_quantity',
        'minimum_stock',
        'image',
        'category_id',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'stock_quantity' => 'integer',
        'minimum_stock' => 'integer',
    ];

    protected static function boot()
    {
        parent::boot();

        // Check for low stock after product is updated
        static::updated(function ($product) {
            if ($product->wasChanged('stock_quantity')) {
                $product->checkLowStock();
            }
        });

        // Check for low stock after product is created
        static::created(function ($product) {
            $product->checkLowStock();
        });
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    /**
     * Check if product stock is low and send notification
     */
    public function checkLowStock()
    {
        // Send notification when stock goes below or equal to minimum stock quantity
        if ($this->stock_quantity <= $this->minimum_stock && $this->stock_quantity > 0) {
            // Send notification instantly
            SendLowStockNotification::dispatchSync($this);
        }
    }

    public function getImageUrlAttribute()
    {
        if (!$this->image) {
            return null;
        }

        // If it's already a full URL, return as is
        if (str_starts_with($this->image, 'http://') || str_starts_with($this->image, 'https://')) {
            return $this->image;
        }

        // If it starts with storage/ or products/, it's a Filament upload
        if (str_starts_with($this->image, 'storage/') || str_starts_with($this->image, 'products/')) {
            return asset('storage/' . ltrim($this->image, 'storage/'));
        }

        // Otherwise, it's a public asset
        return asset($this->image);
    }
}
