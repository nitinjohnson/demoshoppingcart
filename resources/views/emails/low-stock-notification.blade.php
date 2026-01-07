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
            max-width: 600px;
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
        .product-info {
            background-color: #f9fafb;
            border: 1px solid #e5e7eb;
            padding: 20px;
            margin: 20px 0;
            border-radius: 4px;
        }
        .product-info h3 {
            color: #15803d;
            margin: 0 0 15px 0;
            font-size: 20px;
        }
        .info-row {
            display: flex;
            justify-content: space-between;
            padding: 8px 0;
            border-bottom: 1px solid #e5e7eb;
        }
        .info-row:last-child {
            border-bottom: none;
        }
        .info-label {
            font-weight: 600;
            color: #6b7280;
        }
        .info-value {
            color: #374151;
        }
        .stock-warning {
            color: #dc2626;
            font-weight: 700;
            font-size: 18px;
        }
        .button {
            display: inline-block;
            padding: 12px 24px;
            background-color: #16a34a;
            color: #ffffff;
            text-decoration: none;
            border-radius: 6px;
            font-weight: 600;
            margin: 20px 0;
        }
        .button:hover {
            background-color: #15803d;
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
            
            <p>A product in your inventory is running low on stock and requires your attention.</p>
            
            <div class="alert-box">
                <h2>Action Required</h2>
                <p style="margin: 0;">Please review the product details below and consider restocking soon.</p>
            </div>

            <div class="product-info">
                <h3>{{ $product->name }}</h3>
                
                <div class="info-row">
                    <span class="info-label">Current Stock:</span>
                    <span class="info-value stock-warning">{{ $product->stock_quantity }} units</span>
                </div>
                
                <div class="info-row">
                    <span class="info-label">Minimum Stock Level:</span>
                    <span class="info-value">{{ $product->minimum_stock }} units</span>
                </div>
                
                @if($product->category)
                <div class="info-row">
                    <span class="info-label">Category:</span>
                    <span class="info-value">{{ $product->category->name }}</span>
                </div>
                @endif
                
                <div class="info-row">
                    <span class="info-label">Price:</span>
                    <span class="info-value">${{ number_format($product->price, 2) }}</span>
                </div>
                
                @if($product->description)
                <div class="info-row" style="flex-direction: column; align-items: flex-start;">
                    <span class="info-label" style="margin-bottom: 5px;">Description:</span>
                    <span class="info-value">{{ $product->description }}</span>
                </div>
                @endif
            </div>

            <p style="margin-top: 30px;">Please take action to restock this product to avoid running out of inventory.</p>
            
            <p>Thank you for your attention.</p>
        </div>
        
        <div class="email-footer">
            <p>This is an automated notification from {{ config('app.name', 'DemoShop') }}.</p>
            <p>&copy; {{ date('Y') }} {{ config('app.name', 'DemoShop') }}. All rights reserved.</p>
        </div>
    </div>
</body>
</html>

