<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Models\SiteSetting;
use App\Support\Motorsport\PressKitCopy;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Public press and partner kit. Downloads are files already on the site.
 */
class PressKitPageController extends Controller
{
    /**
     * Render the press kit from the `press.kit` site setting.
     */
    public function __invoke(): Response
    {
        $settings = SiteSetting::allAsKeyedArray();
        $kit = PressKitCopy::payload($settings);
        $contact = is_array($settings['contact'] ?? null) ? $settings['contact'] : [];
        $pressEmail = 'press@jenkinstrucksports.com';
        $emails = $contact['emails'] ?? [];
        if (is_array($emails)) {
            foreach ($emails as $email) {
                if (is_array($email) && ($email['label'] ?? null) === 'PRESS' && filled($email['address'] ?? null)) {
                    $pressEmail = (string) $email['address'];
                }
            }
        }

        return Inertia::render('PressKit', [
            'kit' => $kit,
            'pressEmail' => $pressEmail,
            'meta' => [
                'title' => 'Press kit | Jenkins Motorsports',
                'description' => 'Official 2026 Division 1 result, logo files already on the site, and a sponsorship enquiry path. No unpublished claims.',
                'image' => '/images/jenkins-2026-champion-trophy.webp',
            ],
        ]);
    }
}
