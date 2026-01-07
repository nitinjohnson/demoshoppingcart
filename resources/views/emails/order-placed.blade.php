<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Order Confirmation</title>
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
        .order-info {
            background-color: #f0fdf4;
            border-left: 4px solid #16a34a;
            padding: 15px;
            margin: 20px 0;
            border-radius: 4px;
        }
        .order-info h2 {
            color: #15803d;
            margin: 0 0 10px 0;
            font-size: 18px;
        }
        .order-info p {
            margin: 5px 0;
            color: #374151;
        }
        .products-table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
        }
        .products-table th {
            background-color: #f9fafb;
            padding: 12px;
            text-align: left;
            font-weight: 600;
            color: #374151;
            border-bottom: 2px solid #e5e7eb;
        }
        .products-table td {
            padding: 12px;
            border-bottom: 1px solid #e5e7eb;
        }
        .products-table tr:last-child td {
            border-bottom: none;
        }
        .product-image {
            width: 60px;
            height: 60px;
            object-fit: cover;
            border-radius: 4px;
        }
        .total-section {
            background-color: #f9fafb;
            padding: 15px;
            margin: 20px 0;
            border-radius: 4px;
        }
        .total-row {
            display: flex;
            justify-content: space-between;
            padding: 8px 0;
        }
        .total-row.final {
            border-top: 2px solid #e5e7eb;
            margin-top: 10px;
            padding-top: 15px;
            font-size: 18px;
            font-weight: 700;
            color: #15803d;
        }
        .shipping-info {
            background-color: #f9fafb;
            padding: 15px;
            margin: 20px 0;
            border-radius: 4px;
        }
        .email-footer {
            background-color: #f9fafb;
            padding: 20px;
            text-align: center;
            color: #6b7280;
            font-size: 14px;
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
    </style>
</head>
<body>
    <div class="email-container">
        <div class="email-header">
            <h1>Order Confirmation</h1>
        </div>
        
        <div class="email-body">
            <p>Dear {{ $order->user->name }},</p>
            
            <p>Thank you for your order! We're excited to let you know that we've received your order and it's being processed.</p>
            
            <div class="order-info">
                <h2>Order Details</h2>
                <p><strong>Order Number:</strong> {{ $order->order_number }}</p>
                <p><strong>Order Date:</strong> {{ $order->created_at->format('F d, Y h:i A') }}</p>
                <p><strong>Status:</strong> <span style="color: #f59e0b; font-weight: 600;">{{ ucfirst($order->status) }}</span></p>
                <p><strong>Payment Method:</strong> Cash on Delivery (COD)</p>
            </div>

            <h3 style="color: #15803d; margin-top: 30px;">Ordered Products</h3>
            <table class="products-table">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Subtotal</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($order->items as $item)
                    <tr>
                        <td>
                            <div style="display: flex; align-items: center; gap: 10px;">
                                @if($item->product->image)
                                <img src="{{ $item->product->image_url ?? asset('storage/' . $item->product->image) }}" alt="{{ $item->product->name }}" class="product-image" onerror="this.style.display='none'">
                                @endif
                                <div>
                                    <strong>{{ $item->product->name }}</strong>
                                </div>
                            </div>
                        </td>
                        <td>{{ $item->quantity }}</td>
                        <td>${{ number_format($item->price, 2) }}</td>
                        <td>${{ number_format($item->subtotal, 2) }}</td>
                    </tr>
                    @endforeach
                </tbody>
            </table>

            <div class="total-section">
                <div class="total-row">
                    <span>Subtotal:</span>
                    <span>${{ number_format($order->subtotal, 2) }}</span>
                </div>
                <div class="total-row">
                    <span>Tax (10%):</span>
                    <span>${{ number_format($order->tax, 2) }}</span>
                </div>
                <div class="total-row final">
                    <span>Total:</span>
                    <span>${{ number_format($order->total, 2) }}</span>
                </div>
            </div>

            @if($order->shipping_address)
            <div class="shipping-info">
                <h3 style="color: #15803d; margin-top: 0;">Shipping Address</h3>
                <p style="white-space: pre-line;">{{ $order->shipping_address }}</p>
            </div>
            @endif

            @if($order->notes)
            <div class="shipping-info">
                <h3 style="color: #15803d; margin-top: 0;">Order Notes</h3>
                <p style="white-space: pre-line;">{{ $order->notes }}</p>
            </div>
            @endif

            <p style="margin-top: 30px;">We'll send you another email when your order ships. If you have any questions, please don't hesitate to contact us.</p>
            
            <p>Thank you for shopping with us!</p>
        </div>
        
        <div class="email-footer">
            <p>This is an automated email. Please do not reply to this message.</p>
            <p>&copy; {{ date('Y') }} {{ config('app.name', 'DemoShop') }}. All rights reserved.</p>
        </div>
    </div>
</body>
</html>

