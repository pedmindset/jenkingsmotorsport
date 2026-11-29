<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call(AdminUserSeeder::class);
        $this->call(MotorsportContentSeeder::class);
        $this->call(BlogSeeder::class);
        $this->call(DavidJenkins2026ChampionPostSeeder::class);
    }
}
