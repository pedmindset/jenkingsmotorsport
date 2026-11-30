<?php

use Database\Seeders\DavidJenkins2026ChampionPostSeeder;
use Database\Seeders\Season2026ChampionContentSeeder;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schema;

/**
 * Deploy-time content seed for the 2026 BTRC champion post and final standings.
 *
 * Production deploy runs `php artisan migrate --force` (no db:seed), so this
 * migration applies the idempotent content seeders safely on every environment
 * that has not yet recorded this migration.
 */
return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('standings', function (Blueprint $table) {
            $table->decimal('points', 8, 1)->default(0)->change();
        });

        Artisan::call('db:seed', [
            '--class' => Season2026ChampionContentSeeder::class,
            '--force' => true,
        ]);

        Artisan::call('db:seed', [
            '--class' => DavidJenkins2026ChampionPostSeeder::class,
            '--force' => true,
        ]);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('standings', function (Blueprint $table) {
            $table->integer('points')->default(0)->change();
        });
    }
};
