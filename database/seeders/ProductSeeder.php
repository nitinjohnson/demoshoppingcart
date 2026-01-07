<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $products = [
            [
                'name' => 'Fresh Organic Bananas',
                'description' => 'Fresh organic bananas from local farms',
                'price' => 2.99,
                'stock_quantity' => 100,
                'image' => 'assets/images/products/product-img-1.jpg',
            ],
            [
                'name' => 'Whole Wheat Bread',
                'description' => 'Freshly baked whole wheat bread',
                'price' => 4.50,
                'stock_quantity' => 50,
                'image' => 'assets/images/products/product-img-2.jpg',
            ],
            [
                'name' => 'Organic Milk',
                'description' => 'Fresh organic milk 1L',
                'price' => 3.75,
                'stock_quantity' => 75,
                'image' => 'assets/images/products/product-img-3.jpg',
            ],
            [
                'name' => 'Free Range Eggs',
                'description' => 'Farm fresh free range eggs (12 pack)',
                'price' => 5.99,
                'stock_quantity' => 60,
                'image' => 'assets/images/products/product-img-4.jpg',
            ],
            [
                'name' => 'Fresh Tomatoes',
                'description' => 'Locally grown red tomatoes',
                'price' => 3.25,
                'stock_quantity' => 80,
                'image' => 'assets/images/products/product-img-5.jpg',
            ],
            [
                'name' => 'Greek Yogurt',
                'description' => 'Creamy Greek yogurt 500g',
                'price' => 4.25,
                'stock_quantity' => 45,
                'image' => 'assets/images/products/product-img-6.jpg',
            ],
            [
                'name' => 'Fresh Orange Juice',
                'description' => 'Freshly squeezed orange juice 1L',
                'price' => 6.50,
                'stock_quantity' => 30,
                'image' => 'assets/images/products/product-img-7.jpg',
            ],
            [
                'name' => 'Organic Carrots',
                'description' => 'Fresh organic carrots 1kg',
                'price' => 2.75,
                'stock_quantity' => 90,
                'image' => 'assets/images/products/product-img-8.jpg',
            ],
            [
                'name' => 'Premium Coffee Beans',
                'description' => 'Premium roasted coffee beans 500g',
                'price' => 12.99,
                'stock_quantity' => 40,
                'image' => 'assets/images/products/product-img-9.jpg',
            ],
            [
                'name' => 'Fresh Broccoli',
                'description' => 'Fresh green broccoli',
                'price' => 3.50,
                'stock_quantity' => 55,
                'image' => 'assets/images/products/product-img-10.jpg',
            ],
            [
                'name' => 'Organic Honey',
                'description' => 'Pure organic honey 500g',
                'price' => 8.99,
                'stock_quantity' => 35,
                'image' => 'assets/images/products/product-img-11.jpg',
            ],
            [
                'name' => 'Chicken Breast',
                'description' => 'Fresh chicken breast fillets 1kg',
                'price' => 9.99,
                'stock_quantity' => 50,
                'image' => 'assets/images/products/product-img-12.jpg',
            ],
        ];

        foreach ($products as $product) {
            \App\Models\Product::create($product);
        }
    }
}
