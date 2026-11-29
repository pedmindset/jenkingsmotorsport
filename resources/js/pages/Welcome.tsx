import type { PageProps } from '@inertiajs/core';
import { Link, usePage } from '@inertiajs/react';
import { motion, useInView } from 'framer-motion';
import { Activity, ArrowRight, Cpu, Gauge, Wind } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import LandingLayout from '@/layouts/LandingLayout';

import type { HeadlineStat, SeasonRaceRow } from '@/types/motorsport';

type WelcomePageProps = PageProps & {
    appUrl: string;
    canRegister?: boolean;
    homeRaces: SeasonRaceRow[];
    nextRace: SeasonRaceRow | null;
    heroVideoUrl: string;
    countdownFallbackIso: string;
    headlineStats: HeadlineStat[];
};

export default function Welcome() {
    const {
        appUrl,
        nextRace,
        countdownFallbackIso,
        heroVideoUrl,
        headlineStats,
    } = usePage<WelcomePageProps>().props;

    const primaryStat = headlineStats[0] ?? {
        value: '1,160',
        unit: 'BHP',
        label: 'Engine Output',
    };
    const secondaryStat = headlineStats[1] ?? {
        value: '5,500',
        unit: 'Nm',
        label: 'Torque Peak',
    };

    const targetDate = nextRace
        ? new Date(nextRace.startsAt)
        : new Date(countdownFallbackIso);
    const displayDate =
        targetDate > new Date() ? targetDate : new Date(countdownFallbackIso);
    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    function calculateTimeLeft() {
        const difference = +displayDate - +new Date();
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
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);
        return () => clearInterval(timer);
    }, [displayDate]);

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
            title="Jenkins Motorsports | The Architecture of Power"
            description="1,160 BHP. 5,500 Nm Torque. 40 Years of DNA. Hunt the 2026 Title with Jenkins Motorsports."
            image="/images/dave_truck_on_racing_tracks_as_first_2.jpg"
            url={appUrl}
            schema={teamSchema}
        >
            {/* 1. HERO COCKPIT: THE ARCHITECTURE OF POWER */}
            <section className="relative h-[100dvh] w-full overflow-hidden bg-black">
                {/* Video Background */}
                <div className="pointer-events-none absolute inset-0 top-0 z-0 select-none">
                    <iframe
                        className="absolute top-1/2 left-1/2 h-[500%] w-[500%] -translate-x-1/2 -translate-y-1/2 object-cover opacity-60 landscape:h-[175%] landscape:w-[175%]"
                        src={heroVideoUrl}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        title="Background Video"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 z-10 bg-linear-to-b from-black/20 via-blue-950/20 to-black" />
                    <div className="absolute inset-0 z-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
                </div>

                {/* Content Layer */}
                <div className="relative z-20 container mx-auto flex h-full flex-col justify-center px-4 md:px-6">
                    {/* Live Pulse Badge */}
                    <div className="absolute top-32 right-4 flex items-center gap-2 rounded-full border border-white/10 bg-black/80 px-4 py-2 backdrop-blur-md md:right-6">
                        <span className="relative flex h-3 w-3">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75"></span>
                            <span className="relative inline-flex h-3 w-3 rounded-full bg-destructive"></span>
                        </span>
                        <div className="flex flex-col">
                            <span className="text-xs leading-none font-bold tracking-widest text-destructive uppercase">
                                Live Countdown
                            </span>
                            <span className="mt-1 font-mono text-xs leading-none text-white">
                                {(
                                    nextRace?.title ?? 'NEXT ROUND'
                                ).toUpperCase()}
                                : {timeLeft.days}D {timeLeft.hours}H{' '}
                                {timeLeft.minutes}M
                            </span>
                        </div>
                    </div>

                    <div className="max-w-5xl">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                        >
                            <h1 className="mb-6 font-heading text-6xl leading-[0.9] font-black tracking-tighter text-white uppercase italic md:text-8xl lg:text-9xl">
                                The{' '}
                                <span className="bg-linear-to-r from-white to-white/50 bg-clip-text text-transparent">
                                    Architecture
                                </span>{' '}
                                <br />
                                Of <span className="text-primary">Power</span>
                            </h1>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                            className="flex flex-col items-start gap-6 border-l-4 border-primary pl-6 md:flex-row md:items-center md:gap-12"
                        >
                            <div className="space-y-1">
                                <span className="block font-heading text-4xl font-black text-white italic">
                                    {primaryStat.value}{' '}
                                    <span className="text-xl text-primary not-italic">
                                        {primaryStat.unit}
                                    </span>
                                </span>
                                <span className="block text-xs tracking-widest text-muted-foreground uppercase">
                                    {primaryStat.label}
                                </span>
                            </div>
                            <div className="space-y-1">
                                <span className="block font-heading text-4xl font-black text-white italic">
                                    {secondaryStat.value}{' '}
                                    <span className="text-xl text-primary not-italic">
                                        {secondaryStat.unit}
                                    </span>
                                </span>
                                <span className="block text-xs tracking-widest text-muted-foreground uppercase">
                                    {secondaryStat.label}
                                </span>
                            </div>
                            <p className="max-w-lg text-lg font-medium text-white/80 md:text-xl">
                                40 Years of DNA. Experience the visceral
                                intensity of the #69 MAN TGX as we hunt the 2026
                                Title.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            className="mt-12"
                        >
                            <Link
                                href="/season"
                                className="group relative inline-flex -skew-x-12 items-center justify-center bg-primary px-8 py-4 font-heading font-black tracking-widest text-white uppercase italic shadow-[0_0_20px_rgba(37,99,235,0.5)] transition-all hover:scale-105 hover:bg-primary/90"
                            >
                                <span className="flex skew-x-12 items-center gap-2">
                                    Initiate 2026 Campaign{' '}
                                    <ArrowRight className="h-5 w-5" />
                                </span>
                            </Link>
                        </motion.div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 opacity-50">
                    <span className="text-[10px] tracking-[0.2em] text-white uppercase">
                        System Scroll
                    </span>
                    <div className="h-12 w-[1px] bg-linear-to-b from-white to-transparent" />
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
                                    The Evolution
                                </h3>
                                <p className="mt-2 ml-auto max-w-xs font-medium text-white/90 drop-shadow-md">
                                    Refined by telemetry. David Jenkins pushes
                                    the #69 MAN TGX into the digital age.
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
                                To us, it’s a balanced aerodynamic platform. For
                                2026, we’ve optimized the{' '}
                                <strong className="text-white">
                                    MAN D26 Six-Cylinder
                                </strong>{' '}
                                powerplant to maximize mid-range torque,
                                compensating for the regulation-mandated air
                                restrictors.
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
                                —is a data point in our pursuit of the top step.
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
                                        Partner With The Dynasty
                                    </span>
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </LandingLayout>
    );
}
