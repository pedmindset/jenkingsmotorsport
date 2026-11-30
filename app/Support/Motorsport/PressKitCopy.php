<?php

declare(strict_types=1);

namespace App\Support\Motorsport;

/**
 * Public press-kit copy. Figures and credits are already published on the site.
 *
 * @phpstan-type PressAsset array{title: string, href: string, caption: string}
 * @phpstan-type PressPlaceholder array{title: string, note: string}
 * @phpstan-type PressKitPayload array{
 *     eyebrow: string,
 *     headline: string,
 *     intro: string,
 *     result_title: string,
 *     result_body: string,
 *     assets: list<PressAsset>,
 *     placeholders: list<PressPlaceholder>,
 *     deck_href: string,
 *     deck_label: string,
 *     deck_note: string,
 *     hospitality_body: string
 * }
 */
final class PressKitCopy
{
    /**
     * Default press page when the `press.kit` site setting is missing.
     *
     * @return PressKitPayload
     */
    public static function defaults(): array
    {
        return [
            'eyebrow' => 'Press and partners',
            'headline' => 'Second crown. Same workshop.',
            'intro' => 'Jenkins Motorsports is the public name on this site. David Jenkins and the #69 MAN TGX won the 2026 British Truck Racing Championship, Division 1.',
            'result_title' => 'Official 2026 result',
            'result_body' => '506.5 points. 32.5 clear of Stuart Oliver. Sealed at Brands Hatch on 1 November 2026 with two races to spare, after a Saturday double and fifth in Sunday’s first race. First Division 1 title since 2011. Michael Oliver finished third on 394 points.',
            'assets' => [
                [
                    'title' => 'Wordmark, white',
                    'href' => '/images/Jenkins_logo_with_text_color_white.png',
                    'caption' => 'Site logo. A print-ready vector pack is not on this page.',
                ],
                [
                    'title' => 'Mark only',
                    'href' => '/images/Jenkins_logo_without_text.png',
                    'caption' => 'Site mark, for web use.',
                ],
                [
                    'title' => 'Title celebration',
                    'href' => '/images/jenkins-2026-champion-trophy.webp',
                    'caption' => 'David Jenkins celebrates the title at Brands Hatch. Photo: Az Edwards / AE-Photography.co.uk',
                ],
                [
                    'title' => 'Finale, on track',
                    'href' => '/images/jenkins-2026-champion-fireworks.webp',
                    'caption' => 'David Jenkins and the #69 MAN TGX on track at Brands Hatch. Photo: Graham Holbon / holbonphotography.com',
                ],
                [
                    'title' => 'Team celebration',
                    'href' => '/images/jenkins-2026-champion-team.webp',
                    'caption' => 'The team celebrates the 2026 title. The title post does not name a photographer for this frame.',
                ],
            ],
            'placeholders' => [
                [
                    'title' => 'Refreshed champions commercial deck',
                    'note' => 'Needs owner media. The PDF linked here is the existing March 2026 partnership deck, not a title-year rewrite.',
                ],
                [
                    'title' => 'Print-ready logo lockups',
                    'note' => 'Needs owner media. Only the web PNGs already used on the site are available to download.',
                ],
                [
                    'title' => 'Wider livery set',
                    'note' => 'Needs owner media. The three title frames above are the rights-cleared stills already published on the site.',
                ],
            ],
            'deck_href' => '/docs/jenkins _sponsorship_0326.pdf',
            'deck_label' => 'Current partnership deck (March 2026)',
            'deck_note' => 'This is the deck already on the site. It is not a new 2027 champions deck.',
            'hospitality_body' => 'Hospitality enquiries for Convoy in the Park at Donington and for Le Mans use the sponsorship form. Package prices and inclusions are not published here.',
        ];
    }

    /**
     * Merge a stored site setting over the defaults.
     *
     * @param  array<string, mixed>  $settings
     * @return PressKitPayload
     */
    public static function payload(array $settings): array
    {
        $stored = $settings['press.kit'] ?? null;
        if (! is_array($stored)) {
            return self::defaults();
        }

        /** @var PressKitPayload $merged */
        $merged = array_replace(self::defaults(), $stored);

        foreach (['assets', 'placeholders'] as $listKey) {
            if (! isset($stored[$listKey]) || ! is_array($stored[$listKey])) {
                continue;
            }
            $rows = [];
            foreach ($stored[$listKey] as $row) {
                if (is_array($row)) {
                    $rows[] = $row;
                }
            }
            if ($rows !== []) {
                $merged[$listKey] = $rows;
            }
        }

        return $merged;
    }
}
