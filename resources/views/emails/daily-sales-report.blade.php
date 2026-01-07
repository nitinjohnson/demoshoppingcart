<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Daily Sales Report</title>
    <style>
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: #374151;
            background-color: #f9fafb;
            margin: 0;
            padding: 0;
        }
        .email-container {
            max-width: 700px;
            margin: 0 auto;
            background-color: #ffffff;
        }
        .email-header {
            background: linear-gradient(135deg, #16a34a 0%, #15803d 100%);
            padding: 30px 20px;
            text-align: center;
        }
        .email-header h1 {
            color: #ffffff;
            margin: 0;
            font-size: 24px;
            font-weight: 700;
        }
        .email-body {
            padding: 30px 20px;
        }
        .summary-box {
            background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
            border: 1px solid #16a34a;
            padding: 20px;
            margin: 20px 0;
            border-radius: 8px;
        }
        .summary-box h2 {
            color: #15803d;
            margin: 0 0 15px 0;
            font-size: 20px;
        }
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 15px;
            margin-top: 15px;
        }
        .stat-card {
            background-color: #ffffff;
            padding: 15px;
            border-radius: 6px;
            text-align: center;
            border: 1px solid #d1fae5;
        }
        .stat-value {
            font-size: 24px;
            font-weight: 700;
            color: #15803d;
            margin-bottom: 5px;
        }
        .stat-label {
            font-size: 12px;
            color: #6b7280;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .orders-table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
            background-color: #ffffff;
        }
        .orders-table th {
            background-color: #f9fafb;
            padding: 12px;
            text-align: left;
            font-weight: 600;
            color: #374151;
            border-bottom: 2px solid #e5e7eb;
            font-size: 12px;
            text-transform: uppercase;
        }
        .orders-table td {
            padding: 12px;
            border-bottom: 1px solid #e5e7eb;
            font-size: 14px;
        }
        .orders-table tr:last-child td {
            border-bottom: none;
        }
        .orders-table tr:hover {
            background-color: #f9fafb;
        }
        .no-orders {
            text-align: center;
            padding: 40px 20px;
            color: #6b7280;
        }
        .email-footer {
            background-color: #f9fafb;
            padding: 20px;
            text-align: center;
            color: #6b7280;
            font-size: 14px;
        }
        .text-right {
            text-align: right;
        }
        .text-center {
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="email-header">
            <h1>📊 Daily Sales Report</h1>
        </div>
        
        <div class="email-body">
            <p>Dear Admin,</p>
            
            <p>Here is your daily sales report for <strong>{{ $reportDate }}</strong>.</p>
            
            <div class="summary-box">
                <h2>Sales Summary</h2>
                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-value">{{ $totalOrders }}</div>
                        <div class="stat-label">Total Orders</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">${{ number_format($totalRevenue, 2) }}</div>
                        <div class="stat-label">Total Revenue</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">{{ $totalItems }}</div>
                        <div class="stat-label">Items Sold</div>
                    </div>
                </div>
            </div>

            @if($orders->count() > 0)
            <h3 style="color: #15803d; margin-top: 30px; margin-bottom: 15px;">Order Details</h3>
            <table class="orders-table">
                <thead>
                    <tr>
                        <th>Order #</th>
                        <th>Customer</th>
                        <th>Items</th>
                        <th class="text-right">Total</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($orders as $order)
                    <tr>
                        <td><strong>{{ $order->order_number }}</strong></td>
                        <td>{{ $order->user->name ?? 'Guest' }}</td>
                        <td>{{ $order->items->sum('quantity') }} items</td>
                        <td class="text-right"><strong>${{ number_format($order->total, 2) }}</strong></td>
                        <td>
                            <span style="
                                padding: 4px 8px;
                                border-radius: 4px;
                                font-size: 11px;
                                font-weight: 600;
                                text-transform: uppercase;
                                background-color: {{ $order->status === 'completed' ? '#d1fae5' : ($order->status === 'pending' ? '#fef3c7' : '#fee2e2') }};
                                color: {{ $order->status === 'completed' ? '#15803d' : ($order->status === 'pending' ? '#d97706' : '#dc2626') }};
                            ">
                                {{ ucfirst($order->status) }}
                            </span>
                        </td>
                    </tr>
                    @endforeach
                </tbody>
            </table>

            <h3 style="color: #15803d; margin-top: 30px; margin-bottom: 15px;">Top Selling Products</h3>
            @php
                $productSales = [];
                foreach($orders as $order) {
                    foreach($order->items as $item) {
                        $productId = $item->product_id;
                        $productName = $item->product->name ?? 'Unknown Product';
                        if (!isset($productSales[$productId])) {
                            $productSales[$productId] = [
                                'name' => $productName,
                                'quantity' => 0,
                                'revenue' => 0
                            ];
                        }
                        $productSales[$productId]['quantity'] += $item->quantity;
                        $productSales[$productId]['revenue'] += $item->subtotal;
                    }
                }
                // Sort by quantity descending
                usort($productSales, function($a, $b) {
                    return $b['quantity'] - $a['quantity'];
                });
                $topProducts = array_slice($productSales, 0, 5);
            @endphp

            @if(count($topProducts) > 0)
            <table class="orders-table">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th class="text-right">Quantity</th>
                        <th class="text-right">Revenue</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($topProducts as $product)
                    <tr>
                        <td><strong>{{ $product['name'] }}</strong></td>
                        <td class="text-right">{{ $product['quantity'] }}</td>
                        <td class="text-right">${{ number_format($product['revenue'], 2) }}</td>
                    </tr>
                    @endforeach
                </tbody>
            </table>
            @endif

            @else
            <div class="no-orders">
                <p style="font-size: 18px; margin-bottom: 10px;">No orders were placed today.</p>
                <p>Check back tomorrow for sales updates.</p>
            </div>
            @endif

            <p style="margin-top: 30px;">This report is automatically generated every evening at 6:00 PM.</p>
        </div>
        
        <div class="email-footer">
            <p>This is an automated report from {{ config('app.name', 'DemoShop') }}.</p>
            <p>&copy; {{ date('Y') }} {{ config('app.name', 'DemoShop') }}. All rights reserved.</p>
        </div>
    </div>
</body>
</html>

