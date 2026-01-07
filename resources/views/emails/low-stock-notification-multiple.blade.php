<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Low Stock Alert</title>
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
        .alert-box {
            background-color: #f0fdf4;
            border-left: 4px solid #16a34a;
            padding: 15px;
            margin: 20px 0;
            border-radius: 4px;
        }
        .alert-box h2 {
            color: #15803d;
            margin: 0 0 10px 0;
            font-size: 18px;
        }
        .products-table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
            background-color: #ffffff;
        }
        .products-table th {
            background-color: #f9fafb;
            padding: 12px;
            text-align: left;
            font-weight: 600;
            color: #374151;
            border-bottom: 2px solid #e5e7eb;
            font-size: 12px;
            text-transform: uppercase;
        }
        .products-table td {
            padding: 12px;
            border-bottom: 1px solid #e5e7eb;
            font-size: 14px;
        }
        .products-table tr:last-child td {
            border-bottom: none;
        }
        .products-table tr:hover {
            background-color: #f9fafb;
        }
        .stock-warning {
            color: #dc2626;
            font-weight: 700;
        }
        .product-name {
            font-weight: 600;
            color: #15803d;
        }
        .order-info {
            background-color: #f0fdf4;
            border: 1px solid #16a34a;
            padding: 15px;
            margin: 20px 0;
            border-radius: 4px;
        }
        .order-info p {
            margin: 5px 0;
            color: #15803d;
        }
        .email-footer {
            background-color: #f9fafb;
            padding: 20px;
            text-align: center;
            color: #6b7280;
            font-size: 14px;
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="email-header">
            <h1>⚠️ Low Stock Alert</h1>
        </div>
        
        <div class="email-body">
            <p>Dear Admin,</p>
            
            <p>The following {{ $products->count() === 1 ? 'product' : 'products' }} {{ $products->count() === 1 ? 'has' : 'have' }} reached low stock levels and require your attention.</p>
            
            @if($orderNumber)
            <div class="order-info">
                <p><strong>Order Number:</strong> {{ $orderNumber }}</p>
                <p><strong>Triggered by:</strong> Order placement</p>
            </div>
            @endif

            <div class="alert-box">
                <h2>Action Required</h2>
                <p style="margin: 0;">Please review the product details below and consider restocking soon.</p>
            </div>

            <table class="products-table">
                <thead>
                    <tr>
                        <th>Product Name</th>
                        <th>Category</th>
                        <th>Current Stock</th>
                        <th>Minimum Stock</th>
                        <th>Price</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($products as $product)
                    <tr>
                        <td class="product-name">{{ $product->name }}</td>
                        <td>{{ $product->category->name ?? 'N/A' }}</td>
                        <td class="stock-warning">{{ $product->stock_quantity }} units</td>
                        <td>{{ $product->minimum_stock }} units</td>
                        <td>${{ number_format($product->price, 2) }}</td>
                    </tr>
                    @endforeach
                </tbody>
            </table>

            <p style="margin-top: 30px;">Please take action to restock these products to avoid running out of inventory.</p>
            
            <p>Thank you for your attention.</p>
        </div>
        
        <div class="email-footer">
            <p>This is an automated notification from {{ config('app.name', 'DemoShop') }}.</p>
            <p>&copy; {{ date('Y') }} {{ config('app.name', 'DemoShop') }}. All rights reserved.</p>
        </div>
    </div>
</body>
</html>

