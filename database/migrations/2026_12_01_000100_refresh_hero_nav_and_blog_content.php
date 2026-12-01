<?php

declare(strict_types=1);

use App\Models\BlogPost;
use App\Models\Category;
use Database\Seeders\ChampionsCampaignContentSeeder;
use Database\Seeders\DavidJenkins2026ChampionPostSeeder;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\Artisan;

/**
 * Deploy-time refresh for the new hero photograph, header navigation links, and blog posts.
 *
 * Production deploys run migrations without re-seeding, so this applies the idempotent
 * seeders and ensures existing blog posts have categories assigned.
 */
return new class extends Migration
{
    /**
     * Apply the updated hero photo, header navigation, and blog post markdown/categories.
     */
    public function up(): void
    {
        Artisan::call('db:seed', [
            '--class' => ChampionsCampaignContentSeeder::class,
            '--force' => true,
        ]);

        Artisan::call('db:seed', [
            '--class' => DavidJenkins2026ChampionPostSeeder::class,
            '--force' => true,
        ]);

        $previewCategory = Category::query()->updateOrCreate(
            ['slug' => 'season-preview'],
            ['name' => 'Season Preview'],
        );

        BlogPost::query()
            ->where('slug', 'the-reset-why-2026-is-the-year-of-the-predator')
            ->whereNull('category_id')
            ->update(['category_id' => $previewCategory->id]);
    }

    /**
     * Content edits are not reversed automatically.
     */
    public function down(): void
    {
        //
    }
};
