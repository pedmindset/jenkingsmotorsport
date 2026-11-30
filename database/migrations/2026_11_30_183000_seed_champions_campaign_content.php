<?php

use Database\Seeders\ChampionsCampaignContentSeeder;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\Artisan;

/**
 * Deploy-time content for the champions homepage and the 2027 calendar.
 *
 * Production deploy runs migrations and does not re-seed, so this applies the
 * idempotent campaign seeder on environments that have not recorded it yet.
 */
return new class extends Migration
{
    /**
     * Run the champions campaign content seeder.
     */
    public function up(): void
    {
        Artisan::call('db:seed', [
            '--class' => ChampionsCampaignContentSeeder::class,
            '--force' => true,
        ]);
    }

    /**
     * Content edits are not reversed automatically.
     */
    public function down(): void
    {
        //
    }
};
