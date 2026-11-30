<?php

declare(strict_types=1);

namespace App\Support\Motorsport;

/**
 * Homepage champions campaign copy, stored as the `home.campaign` site setting.
 *
 * @phpstan-type CampaignFact array{value: string, label: string}
 * @phpstan-type CampaignPayload array{
 *     eyebrow: string,
 *     headline: string,
 *     subheadline: string,
 *     primary_cta_label: string,
 *     primary_cta_href: string,
 *     secondary_cta_label: string,
 *     secondary_cta_href: string,
 *     meta_title: string,
 *     meta_description: string,
 *     image: string,
 *     image_credit: string,
 *     countdown_label: string,
 *     countdown_note: string,
 *     ticket_note: string,
 *     partner_pitch: string,
 *     close_eyebrow: string,
 *     close_headline: string,
 *     close_body: string,
 *     shop_label: string,
 *     shop_body: string,
 *     facts: list<CampaignFact>
 * }
 */
final class HomeCampaign
{
    /**
     * Published homepage lines. Every figure is already on the site or in the 2026 title story.
     *
     * @return CampaignPayload
     */
    public static function defaults(): array
    {
        return [
            'eyebrow' => '2026 British Truck Racing Champions',
            'headline' => 'The #1 plate comes home',
            'subheadline' => '506.5 points, sealed at Brands Hatch on 1 November. First title since 2011.',
            'primary_cta_label' => 'Read the title story',
            'primary_cta_href' => '/blog/david-jenkins-2026-british-truck-racing-champion',
            'secondary_cta_label' => 'See the 2027 calendar',
            'secondary_cta_href' => '/season/2027-btrc',
            'meta_title' => 'Jenkins Motorsports | 2026 British Truck Racing Champions',
            'meta_description' => 'David Jenkins and the #69 MAN TGX are the 2026 British Truck Racing Champions. 506.5 points, sealed at Brands Hatch on 1 November. The 2027 season opens on 3 April.',
            'image' => '/images/jenkins-2026-champion-trophy.webp',
            'image_credit' => 'Photo: Az Edwards / AE-Photography.co.uk',
            'countdown_label' => 'Days to Brands Hatch 2027',
            'countdown_note' => 'Countdown to 3 April 2027, the published calendar date. Session times have not been published.',
            'ticket_note' => 'Earlybird tickets are on sale for Brands Hatch and Snetterton. Donington was listed as on sale soon in the 5 November 2026 MSV note.',
            'partner_pitch' => 'Partner with the champions. The #69 took the 2026 Division 1 title from the workshop in Stone. The defence starts at Brands Hatch.',
            'close_eyebrow' => 'Built in Stone',
            'close_headline' => 'Defending from April.',
            'close_body' => 'The truck that won it was built in Stone, Staffordshire. The 2027 championship opens at Brands Hatch on 3–4 April.',
            'shop_label' => 'Team shop',
            'shop_body' => 'The existing team shop is open. A champions range is not listed there yet.',
            'facts' => [
                ['value' => '506.5', 'label' => 'Championship points'],
                ['value' => '32.5', 'label' => 'Points clear of second'],
                ['value' => '2', 'label' => 'Races to spare'],
                ['value' => '15', 'label' => 'Years since 2011'],
                ['value' => '5', 'label' => 'Top-three seasons, 2021–2025'],
            ],
        ];
    }

    /**
     * Merge a stored site setting over the published defaults.
     *
     * @param  array<string, mixed>  $settings
     * @return CampaignPayload
     */
    public static function payload(array $settings): array
    {
        $stored = $settings['home.campaign'] ?? null;
        if (! is_array($stored)) {
            return self::defaults();
        }

        /** @var CampaignPayload $merged */
        $merged = array_replace(self::defaults(), $stored);

        if (isset($stored['facts']) && is_array($stored['facts'])) {
            $facts = [];
            foreach ($stored['facts'] as $fact) {
                if (! is_array($fact)) {
                    continue;
                }
                $value = isset($fact['value']) ? trim((string) $fact['value']) : '';
                $label = isset($fact['label']) ? trim((string) $fact['label']) : '';
                if ($value === '' || $label === '') {
                    continue;
                }
                $facts[] = ['value' => $value, 'label' => $label];
            }
            if ($facts !== []) {
                $merged['facts'] = $facts;
            }
        }

        return $merged;
    }
}
