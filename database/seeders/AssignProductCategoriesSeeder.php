<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\Category;
use Illuminate\Database\Seeder;

class AssignProductCategoriesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get all categories
        $categories = [
            'dairy-bread-eggs' => Category::where('slug', 'dairy-bread-eggs')->first(),
            'snacks-munchies' => Category::where('slug', 'snacks-munchies')->first(),
            'fruits-vegetables' => Category::where('slug', 'fruits-vegetables')->first(),
            'cold-drinks-juices' => Category::where('slug', 'cold-drinks-juices')->first(),
            'breakfast-instant-food' => Category::where('slug', 'breakfast-instant-food')->first(),
            'bakery-biscuits' => Category::where('slug', 'bakery-biscuits')->first(),
            'chicken-meat-fish' => Category::where('slug', 'chicken-meat-fish')->first(),
            'tea-coffee-drinks' => Category::where('slug', 'tea-coffee-drinks')->first(),
            'atta-rice-dal' => Category::where('slug', 'atta-rice-dal')->first(),
            'baby-care' => Category::where('slug', 'baby-care')->first(),
            'cleaning-essentials' => Category::where('slug', 'cleaning-essentials')->first(),
            'pet-care' => Category::where('slug', 'pet-care')->first(),
        ];

        // Get all products
        $products = Product::all();

        foreach ($products as $product) {
            $productName = strtolower($product->name);
            $category = null;

            // Dairy, Bread & Eggs
            if (stripos($productName, 'milk') !== false || 
                stripos($productName, 'yogurt') !== false || 
                stripos($productName, 'cheese') !== false ||
                stripos($productName, 'butter') !== false ||
                stripos($productName, 'bread') !== false ||
                stripos($productName, 'eggs') !== false ||
                stripos($productName, 'egg') !== false) {
                $category = $categories['dairy-bread-eggs'];
            }
            // Cold Drinks & Juices (check before fruits/vegetables to catch juices)
            elseif (stripos($productName, 'juice') !== false || 
                    (stripos($productName, 'drink') !== false && stripos($productName, 'coffee') === false && stripos($productName, 'tea') === false) ||
                    stripos($productName, 'soda') !== false ||
                    stripos($productName, 'cola') !== false) {
                $category = $categories['cold-drinks-juices'];
            }
            // Fruits & Vegetables
            elseif (stripos($productName, 'banana') !== false || 
                    stripos($productName, 'tomato') !== false ||
                    stripos($productName, 'carrot') !== false ||
                    stripos($productName, 'broccoli') !== false ||
                    stripos($productName, 'fruit') !== false ||
                    stripos($productName, 'vegetable') !== false ||
                    (stripos($productName, 'orange') !== false && stripos($productName, 'juice') === false) ||
                    stripos($productName, 'apple') !== false) {
                $category = $categories['fruits-vegetables'];
            }
            // Bakery & Biscuits
            elseif (stripos($productName, 'biscuit') !== false || 
                    stripos($productName, 'cookie') !== false ||
                    stripos($productName, 'cake') !== false ||
                    stripos($productName, 'pastry') !== false) {
                $category = $categories['bakery-biscuits'];
            }
            // Chicken, Meat & Fish
            elseif (stripos($productName, 'chicken') !== false || 
                    stripos($productName, 'meat') !== false ||
                    stripos($productName, 'fish') !== false ||
                    stripos($productName, 'beef') !== false ||
                    stripos($productName, 'pork') !== false ||
                    stripos($productName, 'lamb') !== false) {
                $category = $categories['chicken-meat-fish'];
            }
            // Tea, Coffee & Drinks
            elseif (stripos($productName, 'coffee') !== false || 
                    stripos($productName, 'tea') !== false ||
                    stripos($productName, 'honey') !== false) {
                $category = $categories['tea-coffee-drinks'];
            }
            // Breakfast & Instant Food
            elseif (stripos($productName, 'breakfast') !== false || 
                    stripos($productName, 'instant') !== false ||
                    stripos($productName, 'cereal') !== false ||
                    stripos($productName, 'oatmeal') !== false) {
                $category = $categories['breakfast-instant-food'];
            }
            // Snacks & Munchies
            elseif (stripos($productName, 'snack') !== false || 
                    stripos($productName, 'chips') !== false ||
                    stripos($productName, 'nuts') !== false ||
                    stripos($productName, 'crackers') !== false) {
                $category = $categories['snacks-munchies'];
            }
            // Atta, Rice & Dal
            elseif (stripos($productName, 'rice') !== false || 
                    stripos($productName, 'dal') !== false ||
                    stripos($productName, 'lentil') !== false ||
                    stripos($productName, 'wheat') !== false ||
                    stripos($productName, 'flour') !== false ||
                    stripos($productName, 'atta') !== false) {
                $category = $categories['atta-rice-dal'];
            }
            // Baby Care
            elseif (stripos($productName, 'baby') !== false || 
                    stripos($productName, 'diaper') !== false ||
                    stripos($productName, 'formula') !== false) {
                $category = $categories['baby-care'];
            }
            // Cleaning Essentials
            elseif (stripos($productName, 'clean') !== false || 
                    stripos($productName, 'detergent') !== false ||
                    stripos($productName, 'soap') !== false ||
                    stripos($productName, 'shampoo') !== false) {
                $category = $categories['cleaning-essentials'];
            }
            // Pet Care
            elseif (stripos($productName, 'pet') !== false || 
                    stripos($productName, 'dog') !== false ||
                    stripos($productName, 'cat') !== false ||
                    stripos($productName, 'food') !== false) {
                $category = $categories['pet-care'];
            }

            // Assign category if found
            if ($category) {
                $product->category_id = $category->id;
                $product->save();
                $this->command->info("Assigned '{$product->name}' to category '{$category->name}'");
            } else {
                $this->command->warn("Could not assign category for '{$product->name}'");
            }
        }
    }
}

