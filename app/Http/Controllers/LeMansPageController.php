<?php

namespace App\Http\Controllers;

use App\Models\ContentBlock;
use Inertia\Inertia;
use Inertia\Response;

class LeMansPageController extends Controller
{
    public function __invoke(): Response
    {
        $sections = ContentBlock::query()
            ->where('page_slug', 'le-mans')
            ->orderBy('sort_order')
            ->get()
            ->mapWithKeys(fn (ContentBlock $b) => [$b->block_key => $b->payload])
            ->all();

        return Inertia::render('LeMans', [
            'content' => $sections,
            'meta' => [
                'title' => 'Le Mans | 2026 report, 2027 return',
                'description' => 'The 2026 Le Mans round paid championship points: a brace of podiums, an overnight repair, and Team of the Weekend. The series returns on 18–19 September 2027.',
                'image' => '/images/multiple_trucks_on_racing_tracks_2.jpg',
            ],
        ]);
    }
}
