<?php

namespace App\Http\Controllers;

use App\Models\ContentBlock;
use Inertia\Inertia;
use Inertia\Response;

class LegacyPageController extends Controller
{
    public function __invoke(): Response
    {
        $sections = ContentBlock::query()
            ->where('page_slug', 'legacy')
            ->orderBy('sort_order')
            ->get()
            ->mapWithKeys(fn (ContentBlock $b) => [$b->block_key => $b->payload])
            ->all();

        return Inertia::render('Legacy', [
            'content' => $sections,
            'meta' => [
                'title' => 'Legacy | The Dynasty',
                'description' => 'Two Division 1 titles, 2011 and 2026. The Jenkins Motorsports story from the 1984 grid to the #1 plate.',
                'image' => '/images/tony_jenkins_championship_truck.jpg',
            ],
        ]);
    }
}
