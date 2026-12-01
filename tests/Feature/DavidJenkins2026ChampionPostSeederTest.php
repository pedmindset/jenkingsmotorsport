<?php

declare(strict_types=1);

use App\Models\BlogPost;
use App\Models\CareerResult;
use App\Models\Season;
use App\Models\SeasonContender;
use App\Models\Standing;
use Database\Seeders\AdminUserSeeder;
use Database\Seeders\DavidJenkins2026ChampionPostSeeder;
use Database\Seeders\MotorsportContentSeeder;
use Database\Seeders\Season2026ChampionContentSeeder;
use Inertia\Testing\AssertableInertia as Assert;

it('seeds the champion post by slug and is idempotent', function () {
    $this->seed(AdminUserSeeder::class);
    $this->seed(DavidJenkins2026ChampionPostSeeder::class);
    $this->seed(DavidJenkins2026ChampionPostSeeder::class);

    $posts = BlogPost::query()
        ->where('slug', DavidJenkins2026ChampionPostSeeder::SLUG)
        ->get();

    expect($posts)->toHaveCount(1);

    $post = $posts->first();
    expect($post->title)->toContain('2026 British Truck Racing Champion')
        ->and($post->published_at)->not->toBeNull()
        ->and($post->image_path)->toBe('/images/jenkins-2026-champion-fireworks.webp')
        ->and($post->content)->toContain('/images/jenkins-2026-champion-trophy.webp')
        ->and($post->content)->toContain('/images/jenkins-2026-champion-team.webp')
        ->and($post->content)->toContain('Photo: Az Edwards / AE-Photography.co.uk')
        ->and($post->content)->toContain('The Jenkins Motorsport team celebrates the 2026 title.')
        ->and($post->content)->toContain('celebrates the 2026 British Truck Racing Championship title on the cab of the #69 MAN TGX at Brands Hatch')
        ->and($post->content)->toContain('David Jenkins and the Jenkins Motorsport team celebrate the 2026 British Truck Racing Championship in front of the #69 MAN TGX')
        ->and($post->content)->not->toContain('PLACEHOLDER-title-photo')
        ->and($post->content)->not->toContain('EDITOR NOTES')
        ->and($post->content)->not->toContain('The fireworks over Brands Hatch')
        ->and($post->content)->not->toContain('trophy in the garage')
        ->and($post->content)->toContain('#69 MAN TGX')
        ->and($post->content)->toContain('| Pos | Driver | Truck | Points |')
        ->and($post->category?->name)->toBe('Championship')
        ->and($post->tags)->toHaveCount(2);

    $this->get('/blog/'.DavidJenkins2026ChampionPostSeeder::SLUG)
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('BlogPost')
            ->where('post.slug', DavidJenkins2026ChampionPostSeeder::SLUG)
            ->where('meta.title', 'David Jenkins: 2026 British Truck Racing Champion')
            ->where(
                'meta.image_alt',
                'David Jenkins and the #69 MAN TGX on track at Brands Hatch, 2026 BTRC finale'
            )
            ->where('meta.image_credit', 'Photo: Graham Holbon / holbonphotography.com')
            ->has('schema.@graph')
            ->where(
                'schema.@graph.0.image.0.caption',
                'Photo: Graham Holbon / holbonphotography.com'
            )
            ->where(
                'schema.@graph.0.image.1.creditText',
                'Az Edwards / AE-Photography.co.uk'
            )
            ->where(
                'schema.@graph.0.image.2.caption',
                'The Jenkins Motorsport team celebrates the 2026 title.'
            )
            ->where(
                'schema.@graph.0.image.2.url',
                fn ($url) => is_string($url) && str_contains($url, '/images/jenkins-2026-champion-team.webp')
            ));
});

it('seeds final 2026 standings and championship career highlight idempotently', function () {
    $this->seed(MotorsportContentSeeder::class);
    $this->seed(Season2026ChampionContentSeeder::class);

    $seasonId = Season::query()->where('slug', '2026-btrc')->value('id');

    expect(
        Standing::query()->where('season_id', $seasonId)->where('status', 'final')->count()
    )->toBe(12);

    $jenkins = Standing::query()
        ->where('season_id', $seasonId)
        ->whereHas('driver', fn ($q) => $q->where('slug', 'david-jenkins'))
        ->first();

    expect($jenkins)->not->toBeNull()
        ->and((float) $jenkins->points)->toBe(506.5)
        ->and($jenkins->rank)->toBe(1);

    expect(
        CareerResult::query()->where('year', '2026')->where('is_highlight', true)->exists()
    )->toBeTrue();

    $stuartContender = SeasonContender::query()
        ->where('season_id', $seasonId)
        ->whereHas('driver', fn ($q) => $q->where('slug', 'stuart-oliver'))
        ->first();

    expect($stuartContender)->not->toBeNull()
        ->and($stuartContender->subtitle)->toContain('ten-time')
        ->and($stuartContender->subtitle)->not->toContain('11th title');

    $ryanContender = SeasonContender::query()
        ->where('season_id', $seasonId)
        ->whereHas('driver', fn ($q) => $q->where('slug', 'ryan-smith'))
        ->first();

    expect($ryanContender)->not->toBeNull()
        ->and($ryanContender->subtitle)->not->toContain('11th title');
});
