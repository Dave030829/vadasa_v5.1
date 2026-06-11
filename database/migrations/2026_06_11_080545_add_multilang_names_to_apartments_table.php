<?php

use App\Models\Apartment;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('apartments', function (Blueprint $table): void {
            $table->string('name_en')->after('name')->default('');
            $table->string('name_de')->after('name_en')->default('');
        });

        $names = [
            1 => ['hu' => 'Apartman 1', 'en' => 'Apartment 1', 'de' => 'Apartment 1'],
            2 => ['hu' => 'Apartman 2', 'en' => 'Apartment 2', 'de' => 'Apartment 2'],
            3 => ['hu' => 'Apartman 3', 'en' => 'Apartment 3', 'de' => 'Apartment 3'],
        ];

        foreach ($names as $id => $n) {
            Apartment::where('id', $id)->update([
                'name' => $n['hu'],
                'name_en' => $n['en'],
                'name_de' => $n['de'],
            ]);
        }
    }

    public function down(): void
    {
        Schema::table('apartments', function (Blueprint $table): void {
            $table->dropColumn(['name_en', 'name_de']);
        });
    }
};
