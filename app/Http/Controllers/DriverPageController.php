<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Models\CareerResult;
use App\Models\Driver;
use App\Support\PublicMediaUrl;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Public team-driver page. Crew names are not published because none are stored.
 */
class DriverPageController extends Controller
{
    /**
     * Render one team driver with the career table already in the admin.
     */
    public function __invoke(Driver $driver): Response
    {
        abort_unless($driver->is_team_driver, 404);

        $career = CareerResult::query()
            ->orderByDesc('year')
            ->get()
            ->map(fn (CareerResult $result): array => [
                'year' => $result->year,
                'result' => $result->result,
                'division' => $result->division,
                'highlight' => $result->is_highlight,
            ])
            ->values()
            ->all();

        return Inertia::render('Driver', [
            'driver' => [
                'name' => $driver->name,
                'slug' => $driver->slug,
                'truck' => $driver->truck_model,
                'racingNumber' => $driver->racing_number,
                'bio' => $driver->bio,
                'profileImage' => filled($driver->profile_image_path)
                    ? PublicMediaUrl::browserPath((string) $driver->profile_image_path)
                    : null,
            ],
            'careerResults' => $career,
            'meta' => [
                'title' => $driver->name.' | Jenkins Motorsports',
                'description' => 'David Jenkins, driver and engineer of the #69 MAN TGX. Division 1 champion in 2011 and 2026.',
                'image' => '/images/jenkins-2026-champion-trophy.webp',
            ],
        ]);
    }
}
