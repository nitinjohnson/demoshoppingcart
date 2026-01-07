<?php

namespace App\Jobs;

use App\Mail\DailySalesReport;
use App\Models\Order;
use App\Models\Setting;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Mail;

class SendDailySalesReport implements ShouldQueue
{
    use Queueable;

    /**
     * Create a new job instance.
     */
    public function __construct()
    {
        //
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        $adminEmail = Setting::get('admin_email', config('mail.from.address'));
        
        if (!$adminEmail) {
            // Fallback to first user if no admin email is set
            $firstUser = \App\Models\User::first();
            if ($firstUser) {
                $adminEmail = $firstUser->email;
            } else {
                \Log::warning('No admin email configured for daily sales report');
                return;
            }
        }

        // Get today's orders
        $today = now()->startOfDay();
        $orders = Order::where('created_at', '>=', $today)
            ->where('created_at', '<', $today->copy()->addDay())
            ->with(['items.product', 'user'])
            ->get();

        // Calculate totals
        $totalOrders = $orders->count();
        $totalRevenue = $orders->sum('total');
        $totalItems = $orders->sum(function ($order) {
            return $order->items->sum('quantity');
        });

        Mail::to($adminEmail)->send(new DailySalesReport($orders, $totalOrders, $totalRevenue, $totalItems));
    }
}
