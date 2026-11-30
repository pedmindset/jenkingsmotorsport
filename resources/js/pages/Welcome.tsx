import type { PageProps } from '@inertiajs/core';
import { Link, usePage } from '@inertiajs/react';
import { motion, useInView } from 'framer-motion';
import { Activity, ArrowRight, Cpu, Gauge, Wind } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import LandingLayout from '@/layouts/LandingLayout';

import type {
    HomeCampaignCopy,
    SeasonRaceRow,
    TicketLink,
} from '@/types/motorsport';

type WelcomePageProps = PageProps & {
    appUrl: string;
    canRegister?: boolean;
    nextRace: SeasonRaceRow | null;
    ticketLinks: TicketLink[];
    partners: Array<{ name: string; logo: string | null }>;
    shopUrl: string;
    heroVideoUrl: string | null;
    countdownFallbackIso: string;
    campaign: HomeCampaignCopy;
};

export default function Welcome() {
    const {
        appUrl,
        nextRace,
        countdownFallbackIso,
        campaign,
        ticketLinks,
        partners,
        shopUrl,
    } = usePage<WelcomePageProps>().props;

    const targetDate = nextRace
        ? new Date(nextRace.startsAt)
        : new Date(countdownFallbackIso);
    const displayDate = targetDate;
    const targetTime = displayDate.getTime();
    const [timeLeft, setTimeLeft] = useState(() => timeUntil(targetTime));

    function timeUntil(target: number) {
        const difference = target - Date.now();
        if (difference > 0) {
            return {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            };
        }
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    useEffect(() => {
        const tick = () => setTimeLeft(timeUntil(targetTime));
        tick();
        const timer = setInterval(tick, 1000);
        return () => clearInterval(timer);
    }, [targetTime]);

    const timelineRef = useRef(null);
    const isInView = useInView(timelineRef, { once: true, margin: '-100px' });

    const teamSchema = {
        '@context': 'https://schema.org',
        '@type': 'SportsTeam',
        name: 'Jenkins Motorsport',
        url: appUrl,
        logo: `${appUrl}/images/Jenkins_logo_with_text_color_white.png`,
        athlete: [
            {
                '@type': 'Person',
                name: 'Dave Jenkins',
                jobTitle: 'Driver & Engineer',
            },
        ],
        knowsAbout: 'Truck Racing',
        foundingDate: '1984',
    };

    return (
        <LandingLayout
            title={campaign.meta_title}
            description={campaign.meta_description}
            image={campaign.image}
            url={appUrl}
            schema={teamSchema}
        >
            <section className="relative min-h-[100dvh] w-full overflow-hidden bg-black">
                <div className="absolute inset-0 z-0">
                    <img
                        src={campaign.image}
                        alt={campaign.headline}
                        className="h-full w-full object-cover object-center md:object-[62%_center]"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.46)_28%,rgba(0,0,0,0.12)_52%,rgba(0,0,0,0)_72%)]" />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.42)_0%,rgba(0,0,0,0.08)_22%,rgba(0,0,0,0)_46%,rgba(0,0,0,0.28)_100%)]" />
                </div>

                <div className="relative z-20 container mx-auto flex min-h-[100dvh] flex-col justify-center px-4 pt-32 pb-16 md:px-6">
                    <div className="max-w-5xl">
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mb-4 font-heading text-sm font-semibold tracking-[0.35em] text-sky-200 uppercase drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]"
                        >
                            {campaign.eyebrow}
                        </motion.p>
                        <motion.h1
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                            className="mb-6 font-heading text-5xl leading-[0.9] font-black tracking-tighter text-white uppercase italic drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)] md:text-7xl lg:text-8xl"
                        >
                            {campaign.headline}
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="max-w-2xl border-l-4 border-sky-300 pl-6 text-lg font-medium text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)] md:text-xl"
                        >
                            {campaign.subheadline}
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap"
                        >
                            <Link
                                href={campaign.primary_cta_href}
                                className="inline-flex -skew-x-12 items-center justify-center bg-primary px-8 py-4 font-heading font-black tracking-widest text-white uppercase italic shadow-[0_0_20px_rgba(37,99,235,0.5)] transition-all hover:bg-primary/90"
                            >
                                <span className="flex skew-x-12 items-center gap-2">
                                    {campaign.primary_cta_label}{' '}
                                    <ArrowRight className="h-5 w-5" />
                                </span>
                            </Link>
                            <Link
                                href={campaign.secondary_cta_href}
                                className="inline-flex -skew-x-12 items-center justify-center border border-white/30 px-8 py-4 font-heading font-black tracking-widest text-white uppercase italic transition-all hover:bg-white hover:text-black"
                            >
                                <span className="skew-x-12">
                                    {campaign.secondary_cta_label}
                                </span>
                            </Link>
                        </motion.div>
                        <p className="mt-6 text-xs tracking-widest text-white/50 uppercase">
                            {campaign.image_credit}
                        </p>
                    </div>

                    <div className="mt-12 max-w-4xl border border-white/15 bg-black/80 p-5 backdrop-blur-md md:p-6">
                        <p className="font-heading text-xs font-semibold tracking-[0.3em] text-sky-200 uppercase">
                            {campaign.countdown_label}
                        </p>
                        <p className="mt-2 font-heading text-4xl font-black text-white italic md:text-5xl">
                            {String(timeLeft.days).padStart(2, '0')}
                            <span className="ml-2 text-lg text-white/60 not-italic">
                                days
                            </span>
                        </p>
                        <p className="mt-1 font-mono text-sm text-white/70">
                            {String(timeLeft.hours).padStart(2, '0')}h{' '}
                            {String(timeLeft.minutes).padStart(2, '0')}m{' '}
                            {String(timeLeft.seconds).padStart(2, '0')}s
                            {nextRace ? ` · ${nextRace.date}` : ''}
                        </p>
                        <p className="mt-3 max-w-xl text-sm text-white/60">
                            {campaign.countdown_note}
                        </p>
                        {ticketLinks.length > 0 && (
                            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                                {ticketLinks.map((ticket) => (
                                    <a
                                        key={ticket.href}
                                        href={ticket.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-xs font-bold tracking-widest text-primary uppercase hover:text-white"
                                    >
                                        Tickets · {ticket.label}
                                    </a>
                                ))}
                            </div>
                        )}
                        <p className="mt-3 text-sm text-white/50">
                            {campaign.ticket_note}
                        </p>
                    </div>
                </div>
            </section>

            <section className="bg-zinc-950 py-16">
                <div className="container mx-auto grid grid-cols-2 gap-6 px-4 md:grid-cols-5 md:px-6">
                    {campaign.facts.map((fact) => (
                        <div
                            key={fact.label}
                            className="border border-white/10 p-4"
                        >
                            <span className="block font-heading text-3xl font-black text-white italic md:text-4xl">
                                {fact.value}
                            </span>
                            <span className="mt-2 block text-xs tracking-widest text-muted-foreground uppercase">
                                {fact.label}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            {/* 2. THE DYNASTY: PARALLEL EXCELLENCE */}
            <section className="relative overflow-hidden bg-zinc-950 py-24">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="relative grid grid-cols-1 gap-0 lg:grid-cols-2">
                        {/* Connecting Line Graphic */}
                        <div className="absolute top-1/2 left-1/2 z-10 hidden h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary blur-[100px] lg:block" />

                        {/* LEFT: LEGACY */}
                        <div className="group relative h-[600px] overflow-hidden border-r-0 border-white/10 lg:border-r">
                            {/* Improved Overlay for Legibility */}
                            <div className="absolute inset-0 z-10 bg-black/40 transition-colors group-hover:bg-black/20" />
                            <div className="absolute inset-0 z-10 bg-linear-to-t from-black/80 via-black/30 to-black/10" />

                            <img
                                src="/images/tony_jenkins_championship_truck.jpg"
                                alt="Tony Jenkins 1984"
                                className="h-full w-full object-cover contrast-125 grayscale transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute bottom-12 left-8 z-20 md:left-12">
                                <span className="mb-2 block font-heading text-6xl font-black text-white/20 italic">
                                    1984
                                </span>
                                <h3 className="font-heading text-3xl font-bold text-white uppercase italic">
                                    The Origin
                                </h3>
                                <p className="mt-2 max-w-xs font-medium text-white/90 drop-shadow-md">
                                    Forged in raw iron. Tony Jenkins lays the
                                    foundation of a British motorsport legacy.
                                </p>
                            </div>
                        </div>

                        {/* RIGHT: MODERN */}
                        <div className="group relative h-[600px] overflow-hidden">
                            {/* Improved Overlay for Legibility */}
                            <div className="mixed-blend-multiply absolute inset-0 z-10 bg-blue-900/40 transition-colors group-hover:bg-blue-900/20" />
                            <div className="absolute inset-0 z-10 bg-linear-to-t from-black/10 via-black/30 to-black/80" />

                            <img
                                src="/images/dave_truck_on_racing_tracks_as_first_2.jpg"
                                alt="David Jenkins 2026"
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute top-12 right-8 z-20 text-right md:right-12">
                                <span className="mb-2 block font-heading text-6xl font-black text-primary/40 italic">
                                    2026
                                </span>
                                <h3 className="font-heading text-3xl font-bold text-white uppercase italic">
                                    Champions
                                </h3>
                                <p className="mt-2 ml-auto max-w-xs font-medium text-white/90 drop-shadow-md">
                                    The #1 plate is home. 506.5 points, sealed
                                    at Brands Hatch. First title since 2011.
                                </p>
                            </div>
                        </div>

                        {/* Center Badge */}
                        <div className="absolute top-1/2 left-1/2 z-30 -translate-x-1/2 -translate-y-1/2 rotate-45 border-2 border-primary bg-black p-3 shadow-xl">
                            <div className="-rotate-45">
                                <Activity className="h-8 w-8 text-white" />
                            </div>
                        </div>
                    </div>

                    <div className="mx-auto mt-16 max-w-3xl text-center">
                        <h2 className="mb-6 font-heading text-4xl font-black text-white uppercase italic md:text-5xl">
                            The Engineering Handshake
                        </h2>
                        <p className="text-xl text-muted-foreground">
                            In 1984, Tony Jenkins helped forge the sport with
                            raw iron and grit. Today, David Jenkins refines it
                            with molecular engineering. We don't just race
                            trucks; we evolve them.
                        </p>
                        <div className="mt-8">
                            <Link
                                href="/legacy"
                                className="inline-flex items-center gap-2 font-bold tracking-widest text-primary uppercase transition-colors hover:text-white"
                            >
                                Explore the Timeline{' '}
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. TECH DEEP DIVE: BEYOND THE BRICK */}
            <section
                className="relative overflow-hidden bg-slate-950 py-32"
                ref={timelineRef}
            >
                {/* Background Blueprint Overlay */}
                <div className="pointer-events-none absolute inset-0 opacity-10">
                    <img
                        src="/images/dave_truck_overhead_shot_on_tracks.jpg"
                        className="h-full w-full object-cover grayscale invert"
                        alt="Tech"
                    />
                </div>
                <div className="absolute inset-0 bg-linear-to-b from-zinc-950 via-transparent to-zinc-950" />

                <div className="relative z-10 container mx-auto px-4 md:px-6">
                    <div className="flex flex-col items-center gap-16 lg:flex-row">
                        <div className="lg:w-1/2">
                            <span className="mb-4 block font-mono text-sm tracking-widest text-primary uppercase">
                                Spec Sheet: Classified
                            </span>
                            <h2 className="mb-8 font-heading text-5xl leading-[0.9] font-black text-white uppercase italic md:text-7xl">
                                Beyond The <br />
                                <span className="bg-linear-to-r from-zinc-400 to-white bg-clip-text text-transparent">
                                    Brick
                                </span>
                            </h2>
                            <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
                                To the untrained eye, it’s a 5.5-tonne behemoth.
                                To us, it’s a balanced aerodynamic platform. The{' '}
                                <strong className="text-white">
                                    MAN D26 Six-Cylinder
                                </strong>{' '}
                                carried a Balance of Performance restrictor into
                                2026, the price of third in 2025, and won the
                                title anyway.
                            </p>
                            <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
                                Every sensor—from the water-cooled{' '}
                                <strong className="text-white">
                                    Juratek brakes
                                </strong>{' '}
                                to the{' '}
                                <strong className="text-white">
                                    ZF 16-Speed gearbox
                                </strong>
                                —is a data point on the truck that won it.
                            </p>

                            <Button
                                className="-skew-x-12 bg-white px-8 py-6 font-heading font-black text-black uppercase italic hover:bg-zinc-200"
                                asChild
                            >
                                <Link href="/the-machine">
                                    <span className="skew-x-12">
                                        Full Technical Analysis
                                    </span>
                                </Link>
                            </Button>
                        </div>

                        <div className="grid w-full gap-4 lg:w-1/2">
                            {[
                                {
                                    val: '1,160',
                                    unit: 'BHP',
                                    label: 'Engine Output',
                                    icon: Cpu,
                                },
                                {
                                    val: '5,500',
                                    unit: 'NM',
                                    label: 'Torque Peak',
                                    icon: Gauge,
                                },
                                {
                                    val: '100',
                                    unit: 'MPH',
                                    label: 'Electronically Limited',
                                    icon: Wind,
                                },
                                {
                                    val: '67mm',
                                    unit: 'RESTRICTOR',
                                    label: 'Turbo Intake',
                                    icon: Activity,
                                },
                            ].map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={
                                        isInView ? { opacity: 1, x: 0 } : {}
                                    }
                                    transition={{
                                        delay: i * 0.1,
                                        duration: 0.5,
                                    }}
                                    className="group relative flex items-center justify-between overflow-hidden border border-white/10 bg-black/50 p-4 transition-all hover:border-primary/50 hover:bg-white/5"
                                >
                                    <div className="absolute inset-0 translate-x-[-100%] bg-linear-to-r from-primary/10 to-transparent transition-transform duration-700 ease-in-out group-hover:translate-x-[100%]" />

                                    <div className="relative z-10 flex items-center gap-4">
                                        <div className="rounded-md bg-white/5 p-3">
                                            <stat.icon className="h-6 w-6 text-primary" />
                                        </div>
                                        <div>
                                            <span className="block font-heading text-4xl font-black text-white italic transition-colors group-hover:text-primary">
                                                {stat.val}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="relative z-10 text-right">
                                        <span className="block text-xl font-bold text-white/50">
                                            {stat.unit}
                                        </span>
                                        <span className="text-[10px] tracking-widest text-muted-foreground uppercase">
                                            {stat.label}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. R&D HUB: INDUSTRIAL ROI */}
            <section className="relative overflow-hidden bg-white py-24 text-black">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                        <div className="order-2 lg:order-1 lg:col-span-7">
                            <div className="relative skew-x-[-2deg] overflow-hidden rounded-lg border-4 border-black shadow-2xl">
                                <img
                                    src="/images/team_working_on_truck.jpg"
                                    alt="R&D Lab"
                                    className="h-full w-full scale-105 object-cover"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
                                <div className="absolute bottom-6 left-6 text-white">
                                    <span className="font-heading text-xl font-bold uppercase">
                                        Test Subject: 001
                                    </span>
                                    <p className="text-sm opacity-80">
                                        Morris Lubricants Thermal Stress Test //
                                        Pass
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="order-1 lg:order-2 lg:col-span-5">
                            <span className="mb-4 inline-block -skew-x-12 bg-black px-3 py-1 text-xs font-bold tracking-widest text-white uppercase">
                                <span className="skew-x-12">Jenkins Lab</span>
                            </span>
                            <h2 className="mb-6 font-heading text-5xl leading-none font-black uppercase italic md:text-6xl">
                                Industrial <br />
                                <span className="text-primary">ROI</span>
                            </h2>
                            <p className="mb-6 text-lg font-medium text-zinc-600">
                                We are a rolling R&D lab for the world’s most
                                demanding brands. From testing{' '}
                                <span className="font-bold text-black">
                                    Morris Lubricants' Versimax
                                </span>{' '}
                                oil at extreme thermal peaks to validating
                                critical{' '}
                                <span className="font-bold text-black">
                                    LKQ Euro Car Parts
                                </span>{' '}
                                components under race stresses.
                            </p>
                            <p className="mb-8 border-l-4 border-primary pl-4 text-lg text-zinc-600">
                                We provide the data that keeps global logistics
                                moving.
                            </p>

                            <Button
                                className="-skew-x-12 bg-primary px-8 py-6 font-heading font-black text-white uppercase italic shadow-2xl hover:bg-primary/90"
                                asChild
                            >
                                <Link href="/partners">
                                    <span className="skew-x-12">
                                        Partner With The Champions
                                    </span>
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-zinc-950 py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <p className="mb-3 font-heading text-sm tracking-[0.3em] text-primary uppercase">
                        Champions&apos; partners
                    </p>
                    <h2 className="mb-4 max-w-3xl font-heading text-4xl font-black text-white uppercase italic md:text-5xl">
                        The names already on the truck
                    </h2>
                    <p className="mb-10 max-w-2xl text-lg text-muted-foreground">
                        {campaign.partner_pitch}
                    </p>
                    <div className="flex flex-wrap items-center gap-8">
                        {partners.map((partner) => (
                            <img
                                key={partner.name}
                                src={partner.logo ?? ''}
                                alt={partner.name}
                                className="h-12 w-auto max-w-[140px] object-contain"
                            />
                        ))}
                    </div>
                    <Link
                        href="/partners"
                        className="mt-8 inline-flex items-center gap-2 font-bold tracking-widest text-primary uppercase hover:text-white"
                    >
                        Partner with the champions{' '}
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </section>

            <section className="border-t border-white/10 bg-black py-16">
                <div className="container mx-auto flex flex-col gap-6 px-4 md:flex-row md:items-end md:justify-between md:px-6">
                    <div>
                        <p className="font-heading text-sm tracking-[0.3em] text-primary uppercase">
                            {campaign.shop_label}
                        </p>
                        <p className="mt-3 max-w-xl text-lg text-muted-foreground">
                            {campaign.shop_body}
                        </p>
                    </div>
                    <a
                        href={shopUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-heading font-black text-white uppercase italic hover:text-primary"
                    >
                        Visit the team shop <ArrowRight className="h-4 w-4" />
                    </a>
                </div>
            </section>

            <section className="bg-zinc-950 py-24">
                <div className="container mx-auto px-4 md:px-6">
                    <p className="mb-3 font-heading text-sm tracking-[0.3em] text-primary uppercase">
                        {campaign.close_eyebrow}
                    </p>
                    <h2 className="mb-6 font-heading text-5xl font-black text-white uppercase italic md:text-7xl">
                        {campaign.close_headline}
                    </h2>
                    <p className="mb-8 max-w-2xl text-lg text-muted-foreground">
                        {campaign.close_body}
                    </p>
                    <div className="flex flex-col gap-4 sm:flex-row">
                        <Link
                            href="/legacy"
                            className="inline-flex items-center gap-2 font-bold tracking-widest text-primary uppercase hover:text-white"
                        >
                            The 2026 chapter <ArrowRight className="h-4 w-4" />
                        </Link>
                        <Link
                            href="/the-machine"
                            className="inline-flex items-center gap-2 font-bold tracking-widest text-primary uppercase hover:text-white"
                        >
                            The truck that won it{' '}
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </LandingLayout>
    );
}
