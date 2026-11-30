<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Models\BlogPost;
use App\Models\Driver;
use App\Models\Season;
use Illuminate\Http\Response;

/**
 * XML sitemap of public marketing URLs.
 */
class SitemapController extends Controller
{
    /**
     * List static pages plus seasons, posts, and team drivers.
     */
    public function __invoke(): Response
    {
        $paths = [
            '/',
            '/legacy',
            '/the-machine',
            '/partners',
            '/le-mans',
            '/championship',
            '/contact',
            '/gallery',
            '/blog',
            '/press',
            '/privacy-policy',
            '/terms-of-service',
            '/cookie-policy',
        ];

        foreach (Season::query()->orderBy('year')->get() as $season) {
            $paths[] = '/season/'.$season->slug;
        }

        foreach (BlogPost::query()->whereNotNull('published_at')->orderBy('slug')->get() as $post) {
            $paths[] = '/blog/'.$post->slug;
        }

        foreach (Driver::query()->where('is_team_driver', true)->orderBy('slug')->get() as $driver) {
            $paths[] = '/drivers/'.$driver->slug;
        }

        $xml = '<?xml version="1.0" encoding="UTF-8"?>'."\n";
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'."\n";
        foreach ($paths as $path) {
            $xml .= '  <url><loc>'.e(url($path)).'</loc></url>'."\n";
        }
        $xml .= '</urlset>'."\n";

        return response($xml, 200, ['Content-Type' => 'application/xml; charset=UTF-8']);
    }
}
