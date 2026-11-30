<?php

namespace App\Http\Controllers;

use App\Models\Partner;
use App\Models\RaceEvent;
use App\Models\Season;
use App\Models\SiteSetting;
use App\Support\Motorsport\HomeCampaign;
use App\Support\Motorsport\InertiaRaceTransformer;
use App\Support\PublicMediaUrl;
use Inertia\Inertia;
use Inertia\Response;
use Laravel\Fortify\Features;

/**
 * Public homepage: champions campaign, next-round countdown, and partner row.
 */
class HomeController extends Controller
{
    /**
     * Render the champions homepage from site settings and the active season.
     */
    public function __invoke(): Response
    {
        $settings = SiteSetting::allAsKeyedArray();
        $campaign = HomeCampaign::payload($settings);

        $season = Season::query()->where('is_active', true)->orderByDesc('year')->first()
            ?? Season::query()->orderByDesc('year')->first();

        $season?->load(['raceEvents' => fn ($q) => $q->orderBy('sort_order')]);

        $nextRacePayload = null;
        $ticketLinks = [];
        if ($season !== null) {
            /** @var RaceEvent|null $next */
            $next = $season->raceEvents->first(fn (RaceEvent $event): bool => $event->starts_at->isFuture());
            if ($next !== null) {
                $nextRacePayload = InertiaRaceTransformer::toSeasonRaceArray($next);
            }

            foreach ($season->raceEvents as $event) {
                $link = $event->feature_link;
                if (! is_string($link) || ! str_starts_with($link, 'http')) {
                    continue;
                }
                $ticketLinks[] = [
                    'label' => $event->title.' · '.$event->date_display,
                    'href' => $link,
                ];
            }
        }

        $partners = Partner::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->get()
            ->map(fn (Partner $partner): array => [
                'name' => $partner->name,
                'logo' => filled($partner->logo_path)
                    ? PublicMediaUrl::browserPath((string) $partner->logo_path)
                    : null,
            ])
            ->filter(fn (array $partner): bool => filled($partner['logo']))
            ->values()
            ->all();

        $shop = config('motorsport.shop_url');
        $shopUrl = is_string($shop) && $shop !== '' ? $shop : 'https://shop.jenkinstrucksports.com';

        return Inertia::render('Welcome', [
            'canRegister' => Features::enabled(Features::registration()),
            'nextRace' => $nextRacePayload,
            'ticketLinks' => $ticketLinks,
            'partners' => $partners,
            'shopUrl' => $shopUrl,
            'heroVideoUrl' => $settings['home.hero_video_embed_url'] ?? null,
            'countdownFallbackIso' => $settings['home.countdown_fallback_iso'] ?? '2027-04-03T00:00:00+00:00',
            'headlineStats' => $settings['home.headline_stats'] ?? [
                ['value' => '1,160', 'unit' => 'BHP', 'label' => 'Engine Output'],
                ['value' => '5,500', 'unit' => 'Nm', 'label' => 'Torque Peak'],
            ],
            'campaign' => $campaign,
            'meta' => [
                'title' => $campaign['meta_title'],
                'description' => $campaign['meta_description'],
                'image' => $campaign['image'],
            ],
        ]);
    }
}
