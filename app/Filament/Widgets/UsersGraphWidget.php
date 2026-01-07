<?php

namespace App\Filament\Widgets;

use App\Models\User;
use Filament\Widgets\ChartWidget;

class UsersGraphWidget extends ChartWidget
{
    protected ?string $heading = 'User Growth';
    protected static ?int $sort = 3;

    protected function getData(): array
    {
        $last30Days = collect(range(29, 0))->map(function ($daysAgo) {
            $date = now()->subDays($daysAgo)->startOfDay();
            return [
                'date' => $date->format('M d'),
                'users' => User::whereDate('created_at', '<=', $date)->count(),
            ];
        });

        return [
            'datasets' => [
                [
                    'label' => 'Total Users',
                    'data' => $last30Days->pluck('users')->toArray(),
                    'backgroundColor' => 'rgba(59, 130, 246, 0.2)',
                    'borderColor' => 'rgb(59, 130, 246)',
                    'fill' => true,
                ],
            ],
            'labels' => $last30Days->pluck('date')->toArray(),
        ];
    }

    protected function getType(): string
    {
        return 'line';
    }
}

