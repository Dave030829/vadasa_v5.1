<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingsSeeder extends Seeder
{
    public function run(): void
    {
        Setting::set('payment_bank_transfer_enabled', 'true');
        Setting::set('payment_card_enabled', 'false');
    }
}
