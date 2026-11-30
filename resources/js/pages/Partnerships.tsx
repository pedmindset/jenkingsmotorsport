import { Button } from '@/components/ui/button';
import LandingLayout from '@/layouts/LandingLayout';
import type {
    PartnershipTierCard,
    TechnicalPartnerCard,
} from '@/types/motorsport';
import type { PageProps } from '@inertiajs/core';
import { Link, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Download } from 'lucide-react';

type PartnerPitch = {
    eyebrow?: string;
    headline?: string;
    body?: string;
    tiers_intro?: string;
};

type PartnershipsPageProps = PageProps & {
    technicalPartners: TechnicalPartnerCard[];
    tiers: PartnershipTierCard[];
    pitch?: PartnerPitch | null;
    meta?: {
        title?: string;
        description?: string;
        image?: string;
    };
};

export default function Partnerships() {
    const {
        technicalPartners,
        tiers,
        pitch,
        meta: pageMeta,
    } = usePage<PartnershipsPageProps>().props;

    return (
        <LandingLayout
            title={pageMeta?.title ?? 'Partnerships | Champions’ partners'}
            description={
                pageMeta?.description ??
                'Partner with the 2026 British Truck Racing Champions. The 2027 season opens at Brands Hatch on 3–4 April.'
            }
            image="/images/team_working_on_truck.jpg"
        >
            <div className="min-h-screen bg-black">
                {/* Hero Section */}
                <div className="relative overflow-hidden pt-32 pb-24">
                    {/* Background image with overlay */}
                    <div
                        className="fixed-bg absolute fixed inset-0 bg-cover bg-center opacity-40"
                        style={{
                            backgroundImage:
                                'url("/images/multiple_trucks_on_racing_tracks_2.jpg")',
                        }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black via-black/75 to-black" />

                    <div className="relative z-10 container mx-auto px-4 text-center md:px-6">
                        <motion.div
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.6 }}
                            className="mx-auto max-w-4xl"
                        >
                            <span className="mb-6 block font-heading text-sm tracking-[0.3em] text-primary uppercase">
                                {pitch?.eyebrow ??
                                    '2026 British Truck Racing Champions'}
                            </span>
                            <h1 className="mb-6 font-heading text-5xl leading-none font-black text-white uppercase italic md:text-7xl lg:text-8xl">
                                {pitch?.headline ??
                                    'Partner with the champions'}
                            </h1>
                            <p className="mx-auto max-w-3xl font-heading text-xl font-bold tracking-wide text-muted-foreground uppercase md:text-2xl">
                                {pitch?.body ??
                                    'The #69 MAN TGX won Division 1 with 506.5 points. The 2027 season opens at Brands Hatch on 3–4 April.'}
                            </p>
                        </motion.div>
                    </div>
                </div>

                {/* Philosophy Section */}
                <div className="relative z-10 bg-background py-24">
                    <div className="container mx-auto px-4 md:px-6">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative mx-auto mb-24 max-w-5xl overflow-hidden border-l-4 border-primary bg-secondary/20 p-8 md:p-12"
                        >
                            <div className="absolute top-0 right-0 -mt-4 -mr-4 text-primary/10">
                                <span className="font-heading text-[10rem] leading-none font-black italic">
                                    "
                                </span>
                            </div>

                            <blockquote className="relative z-10">
                                <p className="mb-6 font-heading text-2xl leading-relaxed font-bold text-white italic md:text-3xl">
                                    "When a partner’s logo is on our truck, it
                                    means their product has survived the Stone
                                    workshop tear-down and the heat of the
                                    track. If it works for us at 100mph, it will
                                    work for your customers on the M1."
                                </p>
                                <footer className="flex items-center gap-4">
                                    <div className="h-px w-12 bg-primary" />
                                    <cite className="font-heading text-sm tracking-widest text-muted-foreground uppercase not-italic">
                                        David Jenkins,{' '}
                                        <span className="text-primary">
                                            Driver & Lead Engineer
                                        </span>
                                    </cite>
                                </footer>
                            </blockquote>
                        </motion.div>

                        {/* Technical Partners Grid */}
                        <div className="mb-32">
                            <div className="mb-16 text-center">
                                <div className="mb-4 inline-flex items-center gap-3">
                                    <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary" />
                                    <span className="font-heading text-sm tracking-[0.3em] text-primary uppercase">
                                        Rolling Laboratory
                                    </span>
                                    <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary" />
                                </div>
                                <h2 className="font-heading text-4xl font-black text-white uppercase italic md:text-5xl">
                                    Primary{' '}
                                    <span className="text-white">
                                        Technical Partners
                                    </span>
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                                {technicalPartners.map((partner, index) => (
                                    <motion.a
                                        key={partner.name}
                                        href={partner.link ?? '#'}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        initial={{ y: 30, opacity: 0 }}
                                        whileInView={{ y: 0, opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className="group relative block h-[500px] cursor-pointer"
                                    >
                                        {/* Glowing Border effect */}
                                        <div
                                            className={`absolute -inset-0.5 bg-gradient-to-r ${partner.theme.glow} opacity-0 blur transition duration-500 group-hover:opacity-100`}
                                        />

                                        {/* Card Container */}
                                        <div className="relative flex h-full flex-col overflow-hidden border border-white/10 bg-black transition-colors duration-500 hover:border-transparent">
                                            {/* Background Image with Reveal Effect */}
                                            <div
                                                className="absolute inset-0 bg-cover bg-center opacity-60 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-80"
                                                style={{
                                                    backgroundImage:
                                                        partner.image
                                                            ? `url('${partner.image}')`
                                                            : undefined,
                                                }}
                                            />
                                            {/* Heavy Gradient Overlay for Text Readability */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-black/70 transition-all duration-500 group-hover:via-black/80" />

                                            <div className="relative z-10 flex h-full flex-col p-8">
                                                {/* Header */}
                                                <div className="mb-6 flex items-start justify-between">
                                                    <div
                                                        className={`p-3 ${partner.theme.iconBg} rounded-sm backdrop-blur-sm`}
                                                    >
                                                        <img
                                                            src={partner.icon}
                                                            alt={partner.name}
                                                            className="h-8 w-auto object-contain"
                                                        />
                                                    </div>
                                                    {/* Number Removed */}
                                                </div>

                                                {/* Content */}
                                                <div className="flex-grow">
                                                    <h3 className="mb-2 font-condensed text-3xl font-bold tracking-wide text-white uppercase drop-shadow-md">
                                                        {partner.name}
                                                    </h3>
                                                    <span className="mb-4 block font-heading text-xs tracking-widest text-muted-foreground uppercase">
                                                        {partner.role}
                                                    </span>
                                                    <p className="mb-6 font-sans text-sm leading-relaxed text-neutral-300 transition-colors group-hover:text-white">
                                                        {partner.description}
                                                    </p>
                                                </div>

                                                {/* Technical Fact Reveal */}
                                                <div className="relative mt-auto flex min-h-[5rem] items-end overflow-hidden border-t border-white/20 pt-4">
                                                    <div className="absolute bottom-0 w-full translate-y-full opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                                                        <div className="flex items-start gap-3">
                                                            <div
                                                                className={`mt-1 h-1.5 w-1.5 rounded-full ${partner.theme.bar} shrink-0 animate-pulse`}
                                                            />
                                                            <div>
                                                                <span
                                                                    className={`text-xs font-bold tracking-widest uppercase ${partner.theme.iconText} mb-1 block`}
                                                                >
                                                                    Technical
                                                                    Verification
                                                                </span>
                                                                <p className="font-mono text-xs text-white">
                                                                    {
                                                                        partner.technicalFact
                                                                    }
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="absolute bottom-0 flex w-full items-center pb-2 transition-all duration-300 group-hover:translate-y-full group-hover:opacity-0">
                                                        <span className="flex items-center gap-2 text-xs tracking-widest text-white/50 uppercase">
                                                            <div
                                                                className={`h-px w-8 ${partner.theme.bar}`}
                                                            />
                                                            Hover for Data
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.a>
                                ))}
                            </div>
                        </div>

                        {/* Partnership Tiers Table/Grid */}
                        <div className="mb-24">
                            <div className="mb-16 text-center">
                                <h2 className="mb-4 font-heading text-4xl font-black text-white uppercase italic md:text-5xl">
                                    Partner with the{' '}
                                    <span className="text-primary">
                                        Dynasty
                                    </span>
                                </h2>
                                <p className="mx-auto max-w-2xl text-muted-foreground">
                                    {pitch?.tiers_intro ??
                                        'Three tiers for a champions’ 2027 season.'}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-0 border border-white/10 bg-secondary/20 lg:grid-cols-3">
                                {tiers.map((tier, index) => (
                                    <div
                                        key={tier.name}
                                        className={`relative border-b border-white/10 p-8 transition-colors last:border-0 hover:bg-white/5 md:p-12 lg:border-r lg:border-b-0 ${tier.highlight ? 'bg-primary/5' : ''}`}
                                    >
                                        {tier.highlight && (
                                            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-primary/50" />
                                        )}

                                        <h3 className="mb-2 font-heading text-2xl font-black text-white uppercase italic md:text-3xl">
                                            {tier.name}
                                        </h3>
                                        <p className="mb-8 font-sans text-sm font-bold tracking-widest text-primary uppercase">
                                            {tier.impact}
                                        </p>

                                        <ul className="mb-10 space-y-4">
                                            {tier.benefits.map((benefit, i) => (
                                                <li
                                                    key={i}
                                                    className="flex items-start gap-3"
                                                >
                                                    <Check className="h-5 w-5 shrink-0 text-green-500" />
                                                    <span className="text-sm text-neutral-300">
                                                        {benefit}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>

                                        <Button
                                            variant={
                                                tier.highlight
                                                    ? 'default'
                                                    : 'outline'
                                            }
                                            className={`h-12 w-full rounded-none font-heading font-bold uppercase italic ${tier.highlight ? 'bg-primary text-white hover:bg-white hover:text-black' : 'border-white/20 text-white hover:bg-white hover:text-black'}`}
                                            asChild
                                        >
                                            <Link
                                                href={tier.link || '/contact'}
                                            >
                                                {tier.cta}{' '}
                                                <ArrowRight className="ml-2 h-4 w-4" />
                                            </Link>
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* CTA Section */}
                        <div className="pb-12 text-center">
                            <div className="group relative mx-auto max-w-4xl overflow-hidden border border-white/10 bg-gradient-to-r from-neutral-900 to-neutral-950 p-12">
                                <div className="absolute top-0 right-0 -mt-32 -mr-32 h-64 w-64 rounded-full bg-primary/10 blur-3xl transition-all duration-700 group-hover:bg-primary/20" />

                                <h2 className="relative z-10 mb-6 font-heading text-3xl font-black text-white uppercase italic md:text-4xl">
                                    Ready to Deploy Your Brand?
                                </h2>
                                <p className="relative z-10 mx-auto mb-8 max-w-xl text-muted-foreground">
                                    The file below is the partnership deck
                                    already on the site, dated March 2026. It is
                                    not a new champions deck. The press kit
                                    lists what else we can share, and what still
                                    needs owner media.
                                </p>

                                <Button
                                    size="lg"
                                    className="relative z-10 skew-x-[-12deg] transform bg-white px-10 py-8 font-heading text-lg font-black text-black uppercase italic transition-all group-hover:skew-x-[-6deg] hover:bg-primary hover:text-white"
                                    asChild
                                >
                                    <a
                                        href="/docs/jenkins _sponsorship_0326.pdf"
                                        target="_blank"
                                        className="flex skew-x-[12deg] items-center gap-3 group-hover:skew-x-[6deg]"
                                    >
                                        <Download className="h-6 w-6" />
                                        Current partnership deck
                                    </a>
                                </Button>
                                <Button
                                    size="lg"
                                    variant="outline"
                                    className="relative z-10 mt-4 border-white/30 font-heading font-black text-white uppercase italic hover:bg-white hover:text-black"
                                    asChild
                                >
                                    <Link href="/press">Press kit</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </LandingLayout>
    );
}
