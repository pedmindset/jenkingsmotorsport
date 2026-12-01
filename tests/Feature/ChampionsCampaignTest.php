<?php

declare(strict_types=1);

use App\Filament\Resources\Seasons\SeasonResource;
use App\Models\ContentBlock;
use App\Models\PartnershipTier;
use App\Models\RaceEvent;
use App\Models\Season;
use App\Models\SiteSetting;
use App\Models\User;
use Database\Seeders\MotorsportContentSeeder;
use Inertia\Testing\AssertableInertia as Assert;

it('renders a champions homepage aimed at the 2027 opener', function () {
    $this->seed(MotorsportContentSeeder::class);

    $this->get('/')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Welcome')
            ->where('campaign.headline', 'The #1 plate comes home')
            ->where('campaign.image', '/images/jenkins-2026-champion-hero.jpg')
            ->where('campaign.image_credit', 'Photo: Jenkins Motorsports')
            ->where('campaign.primary_cta_label', 'Read the title story')
            ->where('campaign.secondary_cta_href', '/season/2027-btrc')
            ->where('countdownFallbackIso', '2027-04-03T00:00:00+00:00')
            ->where('nextRace.title', 'Brands Hatch')
            ->where('nextRace.date', '3–4 April')
            ->has('ticketLinks', 3)
            ->where('meta.description', 'David Jenkins and the #69 MAN TGX are the 2026 British Truck Racing Champions. 506.5 points, sealed at Brands Hatch on 1 November. The 2027 season opens on 3 April.'));

    /** @var array<int, array<string, mixed>> $navLinks */
    $navLinks = SiteSetting::query()->where('key', 'nav_links')->firstOrFail()->value;
    expect($navLinks)->toBeArray()->not->toBeEmpty();

    $topLevelNames = collect($navLinks)->pluck('name')->filter()->all();
    $topLevelHrefs = collect($navLinks)->pluck('href')->filter()->all();
    expect($topLevelNames)->not->toContain('Contact')
        ->and($topLevelHrefs)->not->toContain('/contact');

    $this->get('/contact')->assertOk();
});

it('publishes the official 2027 calendar with ticket links and no guessed session time', function () {
    $this->seed(MotorsportContentSeeder::class);

    $this->get(route('season.show', ['season' => '2027-btrc']))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Season2026')
            ->where('season.year', 2027)
            ->where('season.showChampionRecap', false)
            ->where('season.hero.headline_primary', 'Now we defend it.')
            ->has('races', 7)
            ->where('races.0.venue', 'Brands Hatch (Indy)')
            ->where('races.0.startsAt', fn (string $startsAt): bool => str_starts_with($startsAt, '2027-04-03T00:00:00'))
            ->where('races.0.link', 'https://tickets.msv.com/calendar/brands-hatch/2027/april/british-truck-racing/default')
            ->where('races.1.link', 'https://tickets.msv.com/calendar/snetterton/2027/may/british-truck-racing/default')
            ->where('races.3.link', null)
            ->where('races.5.date', '18–19 September')
            ->where('races.6.link', 'https://tickets.msv.com/calendar/brands-hatch/2027/november/truck-racing-and-fireworks/default')
            ->where('standingTable.standings', []));

    expect(Season::query()->where('slug', '2027-btrc')->firstOrFail()->is_active)->toBeTrue();
    expect(RaceEvent::query()->where('title', 'Brands Hatch')->where('date_display', '3–4 April')->exists())->toBeTrue();
});

it('rewrites stale legacy, le mans, partner, and machine copy without unverified claims', function () {
    $this->seed(MotorsportContentSeeder::class);

    $timeline = ContentBlock::query()->where('page_slug', 'legacy')->where('block_key', 'timeline')->firstOrFail();
    $chapter = collect($timeline->payload['sections'])->firstWhere('year', '2026');
    expect($chapter['title'])->toBe('The Pinnacle')
        ->and($chapter['subTitle'])->toBe('Second Division 1 title')
        ->and($chapter['paragraphs'][0])->toContain('506.5');

    $facts = ContentBlock::query()->where('page_slug', 'legacy')->where('block_key', 'fact_check_rows')->firstOrFail();
    expect(collect($facts->payload['rows'])->pluck('info'))->toContain('2026 Title');

    $leMans = ContentBlock::query()->where('page_slug', 'le-mans')->get();
    expect($leMans->toJson())->not->toContain('Giti');

    $benefits = PartnershipTier::query()->where('slug', 'title-legacy-partner')->firstOrFail()->benefits;
    expect(implode(' ', $benefits))->not->toContain('docu-series');

    $this->get('/le-mans')->assertOk()->assertDontSee('Giti');
    $this->get('/the-machine')->assertOk()->assertInertia(fn (Assert $page) => $page
        ->where('bop.eyebrow', 'The restriction they still beat')
        ->where('bop.paragraphs.1', fn (string $paragraph): bool => str_contains($paragraph, '506.5')));
    $this->get('/partners')->assertOk()->assertInertia(fn (Assert $page) => $page
        ->where('pitch.headline', 'Partner with the champions'));
});

it('serves the press kit, driver page, season-in-numbers post, and sitemap', function () {
    $this->seed(MotorsportContentSeeder::class);

    $this->get('/press')->assertOk()->assertInertia(fn (Assert $page) => $page
        ->component('PressKit')
        ->where('kit.result_title', 'Official 2026 result')
        ->has('kit.placeholders', 3)
        ->where('pressEmail', 'press@jenkinstrucksports.com'));

    $this->get('/drivers/david-jenkins')->assertOk()->assertInertia(fn (Assert $page) => $page
        ->component('Driver')
        ->where('driver.name', 'David Jenkins')
        ->where('driver.racingNumber', '69')
        ->has('careerResults'));

    $this->get('/drivers/stuart-oliver')->assertNotFound();

    $this->get('/blog/2026-season-in-numbers')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('BlogPost')
            ->where('post.category.name', 'Championship')
            ->where('post.content', fn (string $content): bool => str_contains($content, '| Pos | Driver | Truck | Points | Gap |'))
            ->where('meta.image_credit', 'Photo: Az Edwards / AE-Photography.co.uk'));

    $this->get('/sitemap.xml')
        ->assertOk()
        ->assertHeader('Content-Type', 'application/xml; charset=UTF-8')
        ->assertSee('/season/2027-btrc', false)
        ->assertSee('/press', false);
});

it('splits the season admin form into tabs', function () {
    $this->actingAs(User::factory()->admin()->create());

    $season = Season::query()->create([
        'year' => 2027,
        'slug' => 'admin-2027',
        'title' => 'Admin 2027',
        'is_active' => false,
    ]);

    $this->get(SeasonResource::getUrl('edit', ['record' => $season]))
        ->assertOk()
        ->assertSee('Identity')
        ->assertSee('Public page')
        ->assertSee('Objectives');
});
