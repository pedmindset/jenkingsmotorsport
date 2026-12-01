<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\BlogPost;
use App\Models\Category;
use App\Models\ContentBlock;
use App\Models\Driver;
use App\Models\MediaAsset;
use App\Models\PartnershipTier;
use App\Models\RaceEvent;
use App\Models\Season;
use App\Models\SiteSetting;
use App\Models\Tag;
use App\Models\User;
use App\Support\Motorsport\HomeCampaign;
use App\Support\Motorsport\PressKitCopy;
use Illuminate\Database\Seeder;

/**
 * Idempotent off-season content for the 2026 title and the 2027 calendar.
 *
 * Safe to re-run. Does not invent race results, sponsors, or quotes.
 */
class ChampionsCampaignContentSeeder extends Seeder
{
    /**
     * Official MSV ticket pages linked from the 5 November 2026 earlybird note.
     */
    private const TICKET_BRANDS_OPENER = 'https://tickets.msv.com/calendar/brands-hatch/2027/april/british-truck-racing/default';

    private const TICKET_SNETTERTON = 'https://tickets.msv.com/calendar/snetterton/2027/may/british-truck-racing/default';

    private const TICKET_BRANDS_FINALE = 'https://tickets.msv.com/calendar/brands-hatch/2027/november/truck-racing-and-fireworks/default';

    /**
     * Apply champions copy, the 2027 season, and related public pages.
     */
    public function run(): void
    {
        $this->seedHomeAndNav();
        $this->seed2027Season();
        $this->refresh2026Copy();
        $this->refreshLegacy();
        $this->refreshLeMans();
        $this->refreshPartners();
        $this->refreshMachineStory();
        $this->refreshDriver();
        $this->seedChampionGallery();
        $this->seedSeasonInNumbersPost();

        if ($this->command !== null) {
            $this->command->info('Champions campaign content seeded.');
        }
    }

    /**
     * Homepage campaign, countdown date, navigation, newsletter, and press kit.
     */
    private function seedHomeAndNav(): void
    {
        $shop = config('motorsport.shop_url');
        $shopHref = is_string($shop) && $shop !== '' ? $shop : 'https://shop.jenkinstrucksports.com';

        SiteSetting::setValue('home.campaign', HomeCampaign::defaults());
        SiteSetting::setValue('home.countdown_fallback_iso', '2027-04-03T00:00:00+00:00');
        SiteSetting::setValue('press.kit', PressKitCopy::defaults());
        SiteSetting::setValue('footer.newsletter', [
            'headline' => 'Winter wire',
            'body' => 'One list for the title story, workshop notes, and 2027 ticket alerts.',
        ]);
        SiteSetting::setValue('nav_links', [
            ['name' => 'The Beast', 'href' => '/the-machine', 'external' => false],
            ['name' => 'Legacy', 'href' => '/legacy', 'external' => false],
            ['name' => 'Partners', 'href' => '/partners', 'external' => false],
            [
                'label' => 'Season',
                'items' => [
                    ['name' => '2027 Season', 'href' => '/season/2027-btrc', 'external' => false],
                    ['name' => '2026 Archive', 'href' => '/season/2026-btrc', 'external' => false],
                    ['name' => 'Championship', 'href' => '/championship', 'external' => false],
                ],
            ],
            ['name' => 'Le Mans', 'href' => '/le-mans', 'external' => false],
            [
                'label' => 'Media',
                'items' => [
                    ['name' => 'Gallery', 'href' => '/gallery', 'external' => false],
                    ['name' => 'Paddock Pass', 'href' => '/blog', 'external' => false],
                    ['name' => 'Press kit', 'href' => '/press', 'external' => false],
                ],
            ],
            ['name' => 'Shop', 'href' => $shopHref, 'external' => true],
        ]);
    }

    /**
     * Create the official 2027 calendar and make it the public /season target.
     */
    private function seed2027Season(): void
    {
        $season = Season::query()->updateOrCreate(
            ['slug' => '2027-btrc'],
            [
                'year' => 2027,
                'title' => '2027 British Truck Racing Championship',
                'summary' => 'Seven rounds. The defence of the #1 plate opens at Brands Hatch on 3–4 April.',
                'is_active' => true,
                'objectives' => [
                    [
                        'title' => 'Defend the title',
                        'description' => 'The #69 starts 2027 as the reigning Division 1 champion.',
                        'icon' => 'Trophy',
                    ],
                    [
                        'title' => 'Brands Hatch, 3–4 April',
                        'description' => 'The official opener. Session times have not been published, so the countdown uses the calendar date.',
                        'icon' => 'Flag',
                    ],
                    [
                        'title' => 'Same workshop',
                        'description' => 'The truck is still built in Stone. Partners stay on the public partners page; nothing unverified is added here.',
                        'icon' => 'Wrench',
                    ],
                ],
                'previous_season_banner' => [
                    'eyebrow' => '2026 Season Result',
                    'title' => 'British Champion — 506.5 Points',
                    'body' => 'Clinched at Brands Hatch on 1 November, 32.5 points clear of Stuart Oliver, with two races to spare.',
                ],
                'meta' => [
                    'page_title' => '2027 Season | Now We Defend It',
                    'page_description' => 'Official 2027 British Truck Racing Championship calendar. Opens at Brands Hatch on 3–4 April. Earlybird tickets for Brands Hatch and Snetterton.',
                    'countdown_note' => 'Countdown to 3 April 2027, the published calendar date. Session times have not been published.',
                    'show_champion_recap' => false,
                    'hero' => [
                        'headline_primary' => 'Now we defend it.',
                        'headline_accent' => 'Brands Hatch, 3–4 April.',
                        'intro' => 'Seven official rounds. The championship opens at Brands Hatch on 3–4 April 2027. Earlybird tickets for the opener and for Snetterton are on sale.',
                    ],
                ],
            ],
        );

        $events = [
            [
                'event_code' => '01',
                'title' => 'Brands Hatch',
                'date_display' => '3–4 April',
                'starts_at' => '2027-04-03 00:00:00',
                'ends_at' => '2027-04-04 23:59:59',
                'venue' => 'Brands Hatch (Indy)',
                'country' => 'UK',
                'rounds' => '—',
                'description' => 'Season opener on the Indy circuit, 3–4 April. Earlybird tickets are on sale. The start time has not been published.',
                'highlight' => 'Earlybird tickets',
                'is_international' => false,
                'feature_link' => self::TICKET_BRANDS_OPENER,
                'sort_order' => 1,
            ],
            [
                'event_code' => '02',
                'title' => 'Snetterton',
                'date_display' => '1–2 May',
                'starts_at' => '2027-05-01 00:00:00',
                'ends_at' => '2027-05-02 23:59:59',
                'venue' => 'Snetterton',
                'country' => 'UK',
                'rounds' => '—',
                'description' => '1–2 May. Earlybird tickets are on sale. Moved forward from the 2026 slot, per the official calendar.',
                'highlight' => 'Earlybird tickets',
                'is_international' => false,
                'feature_link' => self::TICKET_SNETTERTON,
                'sort_order' => 2,
            ],
            [
                'event_code' => '03',
                'title' => 'Pembrey',
                'date_display' => '26–27 June',
                'starts_at' => '2027-06-26 00:00:00',
                'ends_at' => '2027-06-27 23:59:59',
                'venue' => 'Pembrey',
                'country' => 'Wales',
                'rounds' => '—',
                'description' => '26–27 June. Date confirmed on the official 2027 calendar. A ticket link is not published here.',
                'highlight' => null,
                'is_international' => false,
                'feature_link' => null,
                'sort_order' => 3,
            ],
            [
                'event_code' => '04',
                'title' => 'Donington Park',
                'date_display' => '7–8 August',
                'starts_at' => '2027-08-07 00:00:00',
                'ends_at' => '2027-08-08 23:59:59',
                'venue' => 'Donington Park',
                'country' => 'UK',
                'rounds' => '—',
                'description' => 'Convoy in the Park, 7–8 August. The 5 November 2026 MSV note listed tickets as on sale soon.',
                'highlight' => 'On sale soon',
                'is_international' => false,
                'feature_link' => null,
                'sort_order' => 4,
            ],
            [
                'event_code' => '05',
                'title' => 'Thruxton',
                'date_display' => '28–29 August',
                'starts_at' => '2027-08-28 00:00:00',
                'ends_at' => '2027-08-29 23:59:59',
                'venue' => 'Thruxton',
                'country' => 'UK',
                'rounds' => '—',
                'description' => '28–29 August. A later date than 2026, per the official calendar.',
                'highlight' => null,
                'is_international' => false,
                'feature_link' => null,
                'sort_order' => 5,
            ],
            [
                'event_code' => '06',
                'title' => 'Le Mans',
                'date_display' => '18–19 September',
                'starts_at' => '2027-09-18 00:00:00',
                'ends_at' => '2027-09-19 23:59:59',
                'venue' => 'Circuit Bugatti, Le Mans',
                'country' => 'France',
                'rounds' => '—',
                'description' => '18–19 September. The penultimate round, in France, as on the official calendar.',
                'highlight' => 'International',
                'is_international' => true,
                'feature_link' => '/le-mans',
                'sort_order' => 6,
            ],
            [
                'event_code' => '07',
                'title' => 'Brands Hatch Fireworks',
                'date_display' => '6–7 November',
                'starts_at' => '2027-11-06 00:00:00',
                'ends_at' => '2027-11-07 23:59:59',
                'venue' => 'Brands Hatch',
                'country' => 'UK',
                'rounds' => '—',
                'description' => 'Trucks and Fireworks, 6–7 November. Tickets are on sale from the circuit page linked below.',
                'highlight' => 'Tickets',
                'is_international' => false,
                'feature_link' => self::TICKET_BRANDS_FINALE,
                'sort_order' => 7,
            ],
        ];

        foreach ($events as $event) {
            RaceEvent::query()->updateOrCreate(
                ['season_id' => $season->id, 'event_code' => $event['event_code']],
                $event,
            );
        }

        Season::query()
            ->where('slug', '!=', '2027-btrc')
            ->update(['is_active' => false]);
    }

    /**
     * Bring 2026 event blurbs that still read as previews into the past tense.
     */
    private function refresh2026Copy(): void
    {
        $season = Season::query()->where('slug', '2026-btrc')->first();
        if ($season === null) {
            return;
        }

        $meta = is_array($season->meta) ? $season->meta : [];
        $meta['show_champion_recap'] = true;
        $season->meta = $meta;
        $season->is_active = false;
        $season->save();

        RaceEvent::query()
            ->where('season_id', $season->id)
            ->where('event_code', '05')
            ->update([
                'description' => 'Convoy in the Park. The flagship summer meeting on the 2026 calendar.',
            ]);

        RaceEvent::query()
            ->where('season_id', $season->id)
            ->where('event_code', '06')
            ->update([
                'description' => 'Points-paying championship round at Circuit Bugatti, 26–27 September. A brace of podiums, an overnight repair, and the Team of the Weekend award. The #69 left France leading the title fight.',
                'highlight' => 'Team of the Weekend',
            ]);
    }

    /**
     * Rewrite the 2026 legacy chapter and add the verified title row.
     */
    private function refreshLegacy(): void
    {
        $timeline = ContentBlock::query()
            ->where('page_slug', 'legacy')
            ->where('block_key', 'timeline')
            ->first();

        if ($timeline !== null && is_array($timeline->payload)) {
            $payload = $timeline->payload;
            $sections = is_array($payload['sections'] ?? null) ? $payload['sections'] : [];
            foreach ($sections as $index => $section) {
                if (! is_array($section) || ($section['year'] ?? null) !== '2026') {
                    continue;
                }
                $sections[$index] = [
                    'year' => '2026',
                    'title' => 'The Pinnacle',
                    'subTitle' => 'Second Division 1 title',
                    'image' => '/images/jenkins-2026-champion-trophy.webp',
                    'filterClass' => '',
                    'themeColor' => 'primary',
                    'align' => 'right',
                    'paragraphs' => [
                        'David Jenkins and the #69 MAN TGX won the 2026 British Truck Racing Championship, Division 1. He sealed it at Brands Hatch on 1 November with 506.5 points, 32.5 clear of Stuart Oliver, and two races still to run. It is the first crown since 2011.',
                    ],
                    'stats' => [
                        ['value' => '506.5', 'label' => 'Points'],
                        ['value' => '#1', 'label' => '2026 Rank'],
                    ],
                ];
            }
            $payload['sections'] = $sections;
            $timeline->payload = $payload;
            $timeline->save();
        }

        $facts = ContentBlock::query()
            ->where('page_slug', 'legacy')
            ->where('block_key', 'fact_check_rows')
            ->first();

        if ($facts === null || ! is_array($facts->payload)) {
            return;
        }

        $payload = $facts->payload;
        $rows = is_array($payload['rows'] ?? null) ? $payload['rows'] : [];
        $titleRow = [
            'info' => '2026 Title',
            'status' => 'Verified',
            'detail' => 'David Jenkins won Division 1 with 506.5 points, 32.5 clear of Stuart Oliver, sealed at Brands Hatch on 1 November.',
        ];
        $replaced = false;
        foreach ($rows as $index => $row) {
            if (is_array($row) && ($row['info'] ?? null) === '2026 Title') {
                $rows[$index] = $titleRow;
                $replaced = true;
            }
        }
        if (! $replaced) {
            $rows[] = $titleRow;
        }
        $payload['rows'] = $rows;
        $facts->payload = $payload;
        $facts->save();
    }

    /**
     * Past-tense Le Mans copy. Removes the unverified Giti Tire mention.
     */
    private function refreshLeMans(): void
    {
        ContentBlock::query()->updateOrCreate(
            ['page_slug' => 'le-mans', 'block_key' => 'report'],
            [
                'sort_order' => 0,
                'payload' => [
                    'eyebrow' => '2026 championship round',
                    'headline' => 'Beyond the Channel.',
                    'accent' => 'The points counted.',
                    'intro' => 'The 26–27 September meeting at Circuit Bugatti was a points-paying championship round. Jenkins scored a brace of podiums, the crew repaired the truck overnight, and the team took the Team of the Weekend award. The #69 left France leading the title fight.',
                    'dates' => '26–27 September 2026',
                    'next' => 'Returns 18–19 September 2027',
                    'stakes' => 'Morris Lubricants was on the truck for a points-paying round in France. The 2027 visit is 18–19 September.',
                ],
            ],
        );

        $journey = ContentBlock::query()
            ->where('page_slug', 'le-mans')
            ->where('block_key', 'journey_locations')
            ->first();

        if ($journey !== null && is_array($journey->payload)) {
            $payload = $journey->payload;
            $locations = is_array($payload['locations'] ?? null) ? $payload['locations'] : [];
            foreach ($locations as $index => $location) {
                if (! is_array($location) || ! is_array($location['tasks'] ?? null)) {
                    continue;
                }
                $tasks = [];
                foreach ($location['tasks'] as $task) {
                    if (! is_string($task)) {
                        continue;
                    }
                    if (str_contains($task, 'Giti')) {
                        $tasks[] = 'Overnight repair between sessions';

                        continue;
                    }
                    $tasks[] = $task;
                }
                $locations[$index]['tasks'] = $tasks;
            }
            $payload['locations'] = $locations;
            $journey->payload = $payload;
            $journey->save();
        }

        $technical = ContentBlock::query()
            ->where('page_slug', 'le-mans')
            ->where('block_key', 'technical_focus')
            ->first();

        if ($technical !== null && is_array($technical->payload)) {
            $payload = $technical->payload;
            $items = is_array($payload['items'] ?? null) ? $payload['items'] : [];
            foreach ($items as $index => $item) {
                if (! is_array($item)) {
                    continue;
                }
                $blob = ($item['title'] ?? '').' '.($item['description'] ?? '');
                if (is_string($blob) && str_contains($blob, 'Giti')) {
                    $items[$index]['title'] = 'Tire pressures';
                    $items[$index]['description'] = 'Pressures set for Bugatti’s higher track temperatures, so the rubber lasts the stint.';
                }
            }
            $payload['items'] = $items;
            $technical->payload = $payload;
            $technical->save();
        }
    }

    /**
     * Retitle partnership tiers for 2027 and drop the undocumented docu-series line.
     */
    private function refreshPartners(): void
    {
        $title = PartnershipTier::query()->where('slug', 'title-legacy-partner')->first();
        if ($title !== null) {
            $title->fill([
                'impact' => 'Champions’ season alignment',
                'benefits' => [
                    'Primary real estate on the Blue/Black/Red livery',
                    'Title naming rights through the 2027 season',
                    '20 VIP hospitality passes for Convoy in the Park',
                ],
            ]);
            $title->save();
        }

        $technical = PartnershipTier::query()->where('slug', 'technical-innovation-partner')->first();
        if ($technical !== null) {
            $technical->impact = 'R&D on the champions’ truck';
            $technical->save();
        }

        $associate = PartnershipTier::query()->where('slug', 'associate-partner')->first();
        if ($associate !== null) {
            $associate->impact = '2027 season placement';
            $associate->save();
        }

        ContentBlock::query()->updateOrCreate(
            ['page_slug' => 'partners', 'block_key' => 'pitch'],
            [
                'sort_order' => 1,
                'payload' => [
                    'eyebrow' => '2026 British Truck Racing Champions',
                    'headline' => 'Partner with the champions',
                    'body' => 'The #69 MAN TGX, built in Stone, won Division 1 with 506.5 points. The 2027 season opens at Brands Hatch on 3–4 April. The partners named on this page are the ones already published. A one-page pitch and the files we can share are on the press kit.',
                    'tiers_intro' => 'Three tiers for a champions’ 2027 season. Enquire, and the conversation starts from what is already on the truck.',
                ],
            ],
        );
    }

    /**
     * BoP story as a content block: the restriction they still beat.
     */
    private function refreshMachineStory(): void
    {
        ContentBlock::query()->updateOrCreate(
            ['page_slug' => 'machine', 'block_key' => 'bop'],
            [
                'sort_order' => 1,
                'payload' => [
                    'eyebrow' => 'The restriction they still beat',
                    'title' => 'The weight of success',
                    'badge' => 'Champions, 2026',
                    'restrictor' => '67mm',
                    'paragraphs' => [
                        'Balance of Performance air restrictors were the price of finishing third in 2025. The #69 had to start 2026 with that restriction on the turbo inlet.',
                        'The restrictor stayed the price of a podium finish. The truck won the 2026 Division 1 title anyway: 506.5 points, sealed at Brands Hatch on 1 November.',
                    ],
                    'note' => 'The 67mm figure is the restrictor size already published on this page. Tested engine output remains 1,160 BHP.',
                ],
            ],
        );
    }

    /**
     * Public bio for David Jenkins, from facts already on the site.
     */
    private function refreshDriver(): void
    {
        $driver = Driver::query()->where('slug', 'david-jenkins')->first();
        if ($driver === null) {
            return;
        }

        $driver->bio = 'David Jenkins drives and engineers the #69 MAN TGX from the workshop in Stone, Staffordshire. He won the British Truck Racing Championship Division 1 title in 2011 and again in 2026. The 2026 crown was sealed at Brands Hatch on 1 November, with 506.5 points, 32.5 clear of Stuart Oliver, and two races still to run. From 2021 to 2025 he finished in the top three every year.';
        $driver->save();
    }

    /**
     * Put the credited 2026 title frames at the top of the gallery.
     */
    private function seedChampionGallery(): void
    {
        $seasonId = Season::query()->where('slug', '2026-btrc')->value('id');

        $champion = Tag::query()->updateOrCreate(['slug' => 'champion'], ['name' => 'Champion']);
        $brands = Tag::query()->updateOrCreate(['slug' => 'brands-hatch'], ['name' => 'Brands Hatch']);

        $frames = [
            [
                'slug' => 'gallery-2026-champion-trophy',
                'path' => '/images/jenkins-2026-champion-trophy.webp',
                'alt' => 'David Jenkins celebrates the 2026 title on the cab at Brands Hatch',
                'caption' => 'Title celebration at Brands Hatch. Photo: Az Edwards / AE-Photography.co.uk',
                'taken_at' => '2026-11-01 18:00:00',
                'sort_order' => 0,
            ],
            [
                'slug' => 'gallery-2026-champion-team',
                'path' => '/images/jenkins-2026-champion-team.webp',
                'alt' => 'The Jenkins Motorsports team celebrates the 2026 title',
                'caption' => 'The team celebrates the 2026 title. The title post does not name a photographer for this frame.',
                'taken_at' => '2026-11-01 17:00:00',
                'sort_order' => 0,
            ],
            [
                'slug' => 'gallery-2026-champion-fireworks',
                'path' => '/images/jenkins-2026-champion-fireworks.webp',
                'alt' => 'The #69 MAN TGX on track at the Brands Hatch finale',
                'caption' => 'On track at Brands Hatch. Photo: Graham Holbon / holbonphotography.com',
                'taken_at' => '2026-11-01 16:00:00',
                'sort_order' => 0,
            ],
        ];

        foreach ($frames as $frame) {
            $asset = MediaAsset::query()->updateOrCreate(
                ['slug' => $frame['slug']],
                [
                    'title' => $frame['alt'],
                    'alt' => $frame['alt'],
                    'path' => $frame['path'],
                    'media_type' => 'image',
                    'category' => 'legacy',
                    'featured' => true,
                    'caption' => $frame['caption'],
                    'taken_at' => $frame['taken_at'],
                    'season_id' => $seasonId,
                    'sort_order' => $frame['sort_order'],
                ],
            );
            $asset->tags()->sync([$champion->id, $brands->id]);
        }
    }

    /**
     * Season-in-numbers post using only published figures. No invented Q&A.
     */
    private function seedSeasonInNumbersPost(): void
    {
        $authorId = User::query()->where('email', 'emmarthurson@gmail.com')->value('id')
            ?? User::query()->where('is_admin', true)->value('id')
            ?? User::query()->value('id');

        $category = Category::query()->updateOrCreate(
            ['slug' => 'championship'],
            ['name' => 'Championship'],
        );

        $racingNews = Tag::query()->updateOrCreate(
            ['slug' => 'racing-news'],
            ['name' => 'Racing News'],
        );

        $content = <<<'MARKDOWN'
The 2026 British Truck Racing Championship is complete. These are figures already published by the championship and on this site. A full race-by-race win list is not included, because one was not compiled for the public site.

## The table

David Jenkins, #69 MAN TGX, finished first on **506.5** points. Stuart Oliver was second on **474**. Michael Oliver was third on **394**. The winning margin was **32.5** points.

| Pos | Driver | Truck | Points | Gap |
|---:|---|---|---:|---:|
| 1 | **David Jenkins** | MAN TGX #69 | **506.5** | — |
| 2 | Stuart Oliver | Volvo VNL | 474 | -32.5 |
| 3 | Michael Oliver | — | 394 | -112.5 |
| 4 | Craig Reid | — | 382 | -124.5 |
| 5 | Nathan Smith | — | 376 | -130.5 |

## How the title was sealed

Jenkins clinched Division 1 at Brands Hatch on Sunday 1 November 2026, with two races still to run. He won both Saturday races and finished fifth in Sunday's first race. It is his second Division 1 title, and his first since 2011.

## The seasons in between

From 2021 to 2025 he finished in the top three every year: runner-up in 2021 and 2022, third in 2023, 2024, and 2025. The 2025 total was 413 points.

## Le Mans

The 26–27 September round at Circuit Bugatti paid championship points. Jenkins scored a brace of podiums, the crew repaired the truck overnight, and the team took the Team of the Weekend award. He left France leading the title fight.

The final championship table is on the [2026 season page](/season/2026-btrc). The title story is [THE CROWN](/blog/david-jenkins-2026-british-truck-racing-champion).

## What is next

The 2027 championship opens at Brands Hatch on 3–4 April. The [2027 calendar](/season/2027-btrc) lists the seven official rounds. Session times for the opener have not been published.
MARKDOWN;

        $post = BlogPost::query()->updateOrCreate(
            ['slug' => '2026-season-in-numbers'],
            [
                'title' => '2026 in numbers',
                'excerpt' => '506.5 points, a 32.5-point margin, and a title sealed at Brands Hatch with two races to spare. Only the figures already published.',
                'content' => $content,
                'image_path' => '/images/jenkins-2026-champion-trophy.webp',
                'is_featured' => false,
                'published_at' => now(),
                'author_id' => $authorId,
                'category_id' => $category->id,
            ],
        );

        $post->tags()->sync([$racingNews->id]);
    }
}
