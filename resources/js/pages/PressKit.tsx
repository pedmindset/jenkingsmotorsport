import LandingLayout from '@/layouts/LandingLayout';
import type { PageProps } from '@inertiajs/core';
import { Link, usePage } from '@inertiajs/react';
import { ArrowRight, Download } from 'lucide-react';

type PressAsset = { title: string; href: string; caption: string };
type PressPlaceholder = { title: string; note: string };

type PressKitPayload = {
    eyebrow: string;
    headline: string;
    intro: string;
    result_title: string;
    result_body: string;
    assets: PressAsset[];
    placeholders: PressPlaceholder[];
    deck_href: string;
    deck_label: string;
    deck_note: string;
    hospitality_body: string;
};

type PressKitPageProps = PageProps & {
    kit: PressKitPayload;
    pressEmail: string;
    meta?: { title?: string; description?: string; image?: string };
};

/**
 * Public press kit. Placeholders are labelled where a file does not exist yet.
 */
export default function PressKit() {
    const { kit, pressEmail, meta } = usePage<PressKitPageProps>().props;

    return (
        <LandingLayout
            title={meta?.title ?? 'Press kit | Jenkins Motorsports'}
            description={meta?.description}
            image={meta?.image ?? '/images/jenkins-2026-champion-trophy.webp'}
        >
            <div className="min-h-screen bg-black">
                <div className="container mx-auto px-4 pt-32 pb-24 md:px-6">
                    <p className="mb-4 font-heading text-sm tracking-[0.3em] text-primary uppercase">
                        {kit.eyebrow}
                    </p>
                    <h1 className="mb-6 max-w-4xl font-heading text-5xl leading-[0.95] font-black text-white uppercase italic md:text-7xl">
                        {kit.headline}
                    </h1>
                    <p className="mb-12 max-w-3xl text-lg text-muted-foreground">
                        {kit.intro}
                    </p>

                    <section className="mb-16 border border-primary/40 bg-primary/10 p-6 md:p-8">
                        <h2 className="font-heading text-2xl font-black text-white uppercase italic md:text-3xl">
                            {kit.result_title}
                        </h2>
                        <p className="mt-4 max-w-3xl text-white/80">
                            {kit.result_body}
                        </p>
                        <Link
                            href="/blog/david-jenkins-2026-british-truck-racing-champion"
                            className="mt-4 inline-flex items-center gap-2 text-sm font-bold tracking-widest text-primary uppercase hover:text-white"
                        >
                            Read the title story{' '}
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </section>

                    <section className="mb-16">
                        <h2 className="mb-6 font-heading text-3xl font-black text-white uppercase italic">
                            Files on the site
                        </h2>
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            {kit.assets.map((asset) => (
                                <a
                                    key={asset.href}
                                    href={asset.href}
                                    className="border border-white/10 bg-white/5 p-5 transition-colors hover:border-primary/50"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <span className="font-heading text-xl font-bold text-white uppercase italic">
                                        {asset.title}
                                    </span>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        {asset.caption}
                                    </p>
                                </a>
                            ))}
                        </div>
                    </section>

                    <section className="mb-16">
                        <h2 className="mb-6 font-heading text-3xl font-black text-white uppercase italic">
                            Needs owner media
                        </h2>
                        <ul className="space-y-4">
                            {kit.placeholders.map((item) => (
                                <li
                                    key={item.title}
                                    className="border-l-4 border-amber-500 bg-white/5 p-5"
                                >
                                    <span className="font-heading text-lg font-bold text-white uppercase">
                                        {item.title}
                                    </span>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        {item.note}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-2">
                        <div className="border border-white/10 p-6">
                            <h2 className="font-heading text-2xl font-black text-white uppercase italic">
                                Partnership deck
                            </h2>
                            <p className="mt-3 text-sm text-muted-foreground">
                                {kit.deck_note}
                            </p>
                            <a
                                href={kit.deck_href}
                                className="mt-4 inline-flex items-center gap-2 font-bold tracking-widest text-primary uppercase hover:text-white"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Download className="h-4 w-4" />{' '}
                                {kit.deck_label}
                            </a>
                        </div>
                        <div className="border border-white/10 p-6">
                            <h2 className="font-heading text-2xl font-black text-white uppercase italic">
                                Hospitality
                            </h2>
                            <p className="mt-3 text-sm text-muted-foreground">
                                {kit.hospitality_body}
                            </p>
                            <Link
                                href="/contact?tier=hospitality"
                                className="mt-4 inline-flex items-center gap-2 font-bold tracking-widest text-primary uppercase hover:text-white"
                            >
                                Sponsorship enquiry{' '}
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </section>

                    <p className="text-muted-foreground">
                        Press:{' '}
                        <a
                            className="text-white hover:text-primary"
                            href={`mailto:${pressEmail}`}
                        >
                            {pressEmail}
                        </a>
                    </p>
                </div>
            </div>
        </LandingLayout>
    );
}
