<?php

namespace App\Filament\Widgets;

use App\Models\Product;
use Filament\Widgets\ChartWidget;

class StockGraphicsWidget extends ChartWidget
{
    protected ?string $heading = 'Stock Levels';
    protected static ?int $sort = 2;

    protected function getData(): array
    {
        $lowStock = Product::whereColumn('stock_quantity', '<=', 'minimum_stock')->count();
        $inStock = Product::whereColumn('stock_quantity', '>', 'minimum_stock')->count();
        $outOfStock = Product::where('stock_quantity', 0)->count();

        return [
            'datasets' => [
                [
                    'label' => 'Products',
                    'data' => [$inStock, $lowStock, $outOfStock],
                    'backgroundColor' => [
                        'rgb(34, 197, 94)',
                        'rgb(251, 191, 36)',
                        'rgb(239, 68, 68)',
                    ],
                ],
            ],
            'labels' => ['In Stock', 'Low Stock', 'Out of Stock'],
        ];
    }

    protected function getType(): string
    {
        return 'doughnut';
    }
}

