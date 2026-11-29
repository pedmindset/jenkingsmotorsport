<?php

namespace Database\Seeders;

use App\Models\CareerResult;
use App\Models\Driver;
use App\Models\RaceEvent;
use App\Models\Season;
use App\Models\SeasonContender;
use App\Models\Standing;
use Illuminate\Database\Seeder;

/**
 * Idempotent updates for final 2026 BTRC Division 1 standings and related page content.
 *
 * Safe to re-run; only touches 2026 season content, the Terry Gibbon driver row,
 * and the 2026 career-result highlight for David Jenkins.
 */
class Season2026ChampionContentSeeder extends Seeder
{
    /**
     * Apply final 2026 champion season / championship content.
     */
    public function run(): void
    {
        $this->ensureDrivers();
        $this->updateSeason();
        $this->updateFinaleEvent();
        $this->seedFinalStandings();
        $this->seedContenders();
        $this->seedCareerResult();

        if ($this->command !== null) {
            $this->command->info('2026 champion season/championship content seeded successfully!');
        }
    }

    /**
     * Ensure drivers referenced by the official final table exist.
     */
    private function ensureDrivers(): void
    {
        Driver::query()->updateOrCreate(
            ['slug' => 'terry-gibbon'],
            [
                'name' => 'Terry Gibbon',
                'truck_model' => 'MAN TGX',
                'is_team_driver' => false,
                'sort_order' => 14,
            ],
        );
    }

    /**
     * Update the active 2026 season summary, objectives, and banners.
     */
    private function updateSeason(): void
    {
        $season = Season::query()->where('slug', '2026-btrc')->first();
        if ($season === null) {
            return;
        }

        $season->fill([
            'summary' => '7 Rounds. 34 Races. The #1 plate comes home.',
            'objectives' => [
                [
                    'title' => 'Championship Reclamation',
                    'description' => 'Done. The #1 plate is back with the #69, fifteen years after the 2011 title.',
                    'icon' => 'Trophy',
                ],
                [
                    'title' => 'Technical Supremacy',
                    'description' => 'The winter work on cooling and low-end torque was built to finish every race. When it counted at Brands Hatch, the truck did exactly that.',
                    'icon' => 'Zap',
                ],
                [
                    'title' => 'Partner ROI',
                    'description' => 'Morris Lubricants, LKQ and Equipment Hub were on the #69 for a full British championship year, including the points-paying round at Le Mans.',
                    'icon' => 'Users',
                ],
            ],
            'previous_season_banner' => [
                'eyebrow' => '2025 Season Result',
                'title' => '3rd Place Overall — 413 Points',
                'body' => 'A hard-fought campaign with consistent podium finishes, the last of five straight seasons in the top three, before the 2026 title.',
            ],
            'meta' => array_merge($season->meta ?? [], [
                'page_title' => '2026 Season | British Truck Racing Champions',
                'page_description' => 'Official 2026 BTRC Division 1 result: David Jenkins and the #69 MAN TGX are British Truck Racing Champions, 32.5 points clear of Stuart Oliver.',
                'result_banner' => [
                    'eyebrow' => '2026 Season Result',
                    'title' => 'British Champion — 506.5 Points',
                    'body' => 'Clinched at Brands Hatch on 1 November with two races to spare. Final margin: 32.5 points over Stuart Oliver. Read the title story in Paddock Pass.',
                    'link' => '/blog/david-jenkins-2026-british-truck-racing-champion',
                    'link_label' => 'Read THE CROWN',
                    'next_up' => 'The 2027 championship opens at Brands Hatch on 3–4 April.',
                ],
                'hero' => [
                    'headline_primary' => '7 Rounds. 34 Races.',
                    'headline_accent' => 'The #1 Plate Comes Home.',
                    'intro' => 'David Jenkins and the #69 MAN TGX are the 2026 British Truck Racing Champions. He sealed the Division 1 title at Brands Hatch on 1 November, with two races to spare, fifteen years after his first crown.',
                ],
            ]),
        ]);
        $season->save();
    }

    /**
     * Replace the Brands Hatch finale preview copy with the title-decider result.
     */
    private function updateFinaleEvent(): void
    {
        $season = Season::query()->where('slug', '2026-btrc')->first();
        if ($season === null) {
            return;
        }

        RaceEvent::query()->updateOrCreate(
            ['season_id' => $season->id, 'event_code' => '07'],
            [
                'title' => 'The Grand Finale',
                'date_display' => 'Oct 31 – Nov 1',
                'starts_at' => '2026-10-31 09:00:00',
                'ends_at' => '2026-11-01 18:00:00',
                'venue' => 'Brands Hatch (Indy)',
                'country' => 'UK',
                'rounds' => '30 – 34',
                'description' => 'Trucks and Fireworks. David Jenkins sealed the 2026 Division 1 title here on 1 November, with two races to spare, after winning both Saturday races and finishing fifth on Sunday morning.',
                'highlight' => 'Title Decider — Champion',
                'is_international' => false,
                'feature_link' => null,
                'sort_order' => 7,
            ],
        );
    }

    /**
     * Replace provisional 2026 Division 1 standings with the official final table.
     */
    private function seedFinalStandings(): void
    {
        $season = Season::query()->where('slug', '2026-btrc')->first();
        if ($season === null) {
            return;
        }

        $final2026 = [
            ['slug' => 'david-jenkins', 'rank' => 1, 'points' => 506.5],
            ['slug' => 'stuart-oliver', 'rank' => 2, 'points' => 474],
            ['slug' => 'michael-oliver', 'rank' => 3, 'points' => 394],
            ['slug' => 'craig-reid', 'rank' => 4, 'points' => 382],
            ['slug' => 'nathan-smith', 'rank' => 5, 'points' => 376],
            ['slug' => 'steven-powell', 'rank' => 6, 'points' => 354],
            ['slug' => 'neil-yates', 'rank' => 7, 'points' => 335],
            ['slug' => 'john-bowler', 'rank' => 8, 'points' => 318],
            ['slug' => 'simon-reid', 'rank' => 9, 'points' => 281],
            ['slug' => 'tom-orourke', 'rank' => 10, 'points' => 233],
            ['slug' => 'terry-gibbon', 'rank' => 11, 'points' => 127],
            ['slug' => 'richard-collett', 'rank' => 12, 'points' => 92],
        ];

        $seededDriverIds = [];
        foreach ($final2026 as $row) {
            $driver = Driver::query()->where('slug', $row['slug'])->first();
            if ($driver === null) {
                continue;
            }

            $seededDriverIds[] = $driver->id;

            Standing::query()->updateOrCreate(
                ['season_id' => $season->id, 'driver_id' => $driver->id],
                [
                    'rank' => $row['rank'],
                    'points' => $row['points'],
                    'division' => 'BTRC Division 1',
                    'status' => 'final',
                ],
            );
        }

        Standing::query()
            ->where('season_id', $season->id)
            ->where('division', 'BTRC Division 1')
            ->whereNotIn('driver_id', $seededDriverIds)
            ->delete();
    }

    /**
     * Refresh the championship contenders board for a completed 2026 title fight.
     */
    private function seedContenders(): void
    {
        $season = Season::query()->where('slug', '2026-btrc')->first();
        if ($season === null) {
            return;
        }

        $contenders = [
            [
                'driver_slug' => 'david-jenkins',
                'subtitle' => '2026 British Champion — 506.5 pts',
                'threat' => 'jenkins',
                'sort_order' => 1,
            ],
            [
                'driver_slug' => 'stuart-oliver',
                'subtitle' => 'Vice-champion — ten-time title winner',
                'threat' => 'extreme',
                'sort_order' => 2,
            ],
            [
                'driver_slug' => 'michael-oliver',
                'subtitle' => '3rd overall — 394 pts',
                'threat' => 'high',
                'sort_order' => 3,
            ],
            [
                'driver_slug' => 'ryan-smith',
                'subtitle' => 'Reigning 2025 champion',
                'threat' => 'high',
                'sort_order' => 4,
            ],
        ];

        $keptDriverIds = [];
        foreach ($contenders as $c) {
            $driver = Driver::query()->where('slug', $c['driver_slug'])->first();
            if ($driver === null) {
                continue;
            }

            $keptDriverIds[] = $driver->id;

            SeasonContender::query()->updateOrCreate(
                ['season_id' => $season->id, 'driver_id' => $driver->id],
                [
                    'name' => $driver->name,
                    'subtitle' => $c['subtitle'],
                    'threat_level' => $c['threat'],
                    'sort_order' => $c['sort_order'],
                ],
            );
        }

        SeasonContender::query()
            ->where('season_id', $season->id)
            ->whereNotIn('driver_id', $keptDriverIds)
            ->delete();
    }

    /**
     * Insert the 2026 British Champion career result above prior seasons.
     */
    private function seedCareerResult(): void
    {
        CareerResult::query()->updateOrCreate(
            ['year' => '2026'],
            [
                'result' => 'BRITISH CHAMPION',
                'division' => 'BTRC Division 1',
                'is_highlight' => true,
                'sort_order' => 7,
            ],
        );
    }
}
