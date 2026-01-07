<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            ['name' => 'Dairy, Bread & Eggs', 'show_in_menu' => true, 'sort_order' => 1],
            ['name' => 'Snacks & Munchies', 'show_in_menu' => true, 'sort_order' => 2],
            ['name' => 'Fruits & Vegetables', 'show_in_menu' => true, 'sort_order' => 3],
            ['name' => 'Cold Drinks & Juices', 'show_in_menu' => true, 'sort_order' => 4],
            ['name' => 'Breakfast & Instant Food', 'show_in_menu' => true, 'sort_order' => 5],
            ['name' => 'Bakery & Biscuits', 'show_in_menu' => true, 'sort_order' => 6],
            ['name' => 'Chicken, Meat & Fish', 'show_in_menu' => true, 'sort_order' => 7],
            ['name' => 'Tea, Coffee & Drinks', 'show_in_menu' => true, 'sort_order' => 8],
            ['name' => 'Atta, Rice & Dal', 'show_in_menu' => true, 'sort_order' => 9],
            ['name' => 'Baby Care', 'show_in_menu' => true, 'sort_order' => 10],
            ['name' => 'Cleaning Essentials', 'show_in_menu' => true, 'sort_order' => 11],
            ['name' => 'Pet Care', 'show_in_menu' => true, 'sort_order' => 12],
        ];

        foreach ($categories as $categoryData) {
            Category::updateOrCreate(
                ['slug' => Str::slug($categoryData['name'])],
                [
                    'name' => $categoryData['name'],
                    'slug' => Str::slug($categoryData['name']),
                    'description' => null,
                    'show_in_menu' => $categoryData['show_in_menu'],
                    'sort_order' => $categoryData['sort_order'],
                ]
            );
        }
    }
}
