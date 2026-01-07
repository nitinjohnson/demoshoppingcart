<?php

namespace App\Jobs;

use App\Mail\LowStockNotification;
use App\Models\Product;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Mail;

class SendLowStockNotification implements ShouldQueue
{
    use Queueable;

    public $product;

    public function __construct(Product $product)
    {
        $this->product = $product;
    }

    public function handle(): void
    {
        $adminUsers = \App\Models\User::where('user_type', 1)->get();
        
        if ($adminUsers->isNotEmpty()) {
            foreach ($adminUsers as $adminUser) {
                Mail::to($adminUser->email)->send(new LowStockNotification($this->product));
            }
        }
    }
}
