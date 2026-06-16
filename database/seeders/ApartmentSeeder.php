<?php

namespace Database\Seeders;

use App\Models\Apartment;
use Illuminate\Database\Seeder;

class ApartmentSeeder extends Seeder
{
    public function run(): void
    {
        $apartments = [
            [
                'id' => 1,
                'name' => 'A Fő Apartman',
                'name_en' => 'The Main Suite',
                'name_de' => 'Die Hauptsuite',
                'slug' => 'fo-apartman',
                'price_per_night' => 49900,
            ],
            [
                'id' => 2,
                'name' => 'Az Erdei Loft',
                'name_en' => 'The Forest Loft',
                'name_de' => 'Das Waldloft',
                'slug' => 'erdei-loft',
                'price_per_night' => 44900,
            ],
            [
                'id' => 3,
                'name' => 'Az Emelt Rezidencia',
                'name_en' => 'The Elevated Residence',
                'name_de' => 'Die Erhöhte Residenz',
                'slug' => 'emelt-rezidencia',
                'price_per_night' => 59900,
            ],
        ];

        foreach ($apartments as $data) {
            Apartment::create($data);
        }
    }
}
