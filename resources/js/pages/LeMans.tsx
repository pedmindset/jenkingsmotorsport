import type { PageProps } from '@inertiajs/core';
import { Link, usePage } from '@inertiajs/react';
import {
    AnimatePresence,
    motion,
    useScroll,
    useTransform,
} from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
    ArrowRight,
    Award,
    Calendar,
    Camera,
    ChevronRight,
    FileText,
    Flag,
    Globe,
    Moon,
    Package,
    Sun,
    Truck,
    Users,
    X,
} from 'lucide-react';
import { createElement, useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import LandingLayout from '@/layouts/LandingLayout';
import { motorsportLucideIcon } from '@/lib/motorsport-icons';
import type { LeMansContent, LeMansJourneyLocation } from '@/types/motorsport';

interface JourneyLocation {
    id: string;
    name: string;
    city: string;
    icon: LucideIcon;
    color: string;
    position: number;
    tasks: string[];
    description: string;
}

const FALLBACK_JOURNEY_RAW: LeMansJourneyLocation[] = [
    {
        id: 'workshop',
        name: 'The Workshop',
        city: 'STONE',
        icon: 'Wrench',
        color: 'text-primary',
        position: 0,
        tasks: [
            'Complete engine diagnostics & tear-down',
            'Pack specialized ZF gearbox components',
            'Prepare pressurized water-cooling tanks',
            'Load mobile workshop equipment',
            'Final chassis inspection & sign-off',
        ],
        description:
            'The Stone, Staffordshire workshop transforms into a command center. Every component is checked, documented, and prepared for the 24-hour journey.',
    },
    {
        id: 'ferry',
        name: 'The Channel',
        city: 'DOVER → CALAIS',
        icon: 'Ship',
        color: 'text-blue-400',
        position: 40,
        tasks: [
            'Customs documentation clearance',
            'Technical equipment manifests',
            'International racing permits',
            'Vehicle weight certification',
            '24-hour transit coordination',
        ],
        description:
            'The #69 MAN, mobile workshop, and hospitality suite are loaded onto specialized haulers for the crossing. Precision documentation ensures smooth border transitions.',
    },
    {
        id: 'track',
        name: 'The Track',
        city: 'LE MANS',
        icon: 'Flag',
        color: 'text-destructive',
        position: 100,
        tasks: [
            'Erect Jenkins "Village" compound',
            'Set up engine tear-down environment',
            'Calibrate water-spray cooling system',
            'Coordinate with Giti Tire technicians',
            'Prepare B2B hospitality suite',
        ],
        description:
            'At Circuit Bugatti, the Jenkins footprint rises — a high-tech compound designed to host international partners and provide race-ready infrastructure.',
    },
];

function toJourneyLocations(raw: LeMansJourneyLocation[]): JourneyLocation[] {
    return raw.map((l) => ({
        ...l,
        icon: motorsportLucideIcon(l.icon),
    }));
}

const FALLBACK_CIRCUIT_FEATURES = [
    {
        name: 'Dunlop Curve',
        description:
            'The legendary high-speed sweeper requiring precise throttle control through the apex.',
    },
    {
        name: 'Chicane de la Chapelle',
        description:
            'Heavy braking zone demanding maximum water-spray cooling to prevent brake fade.',
    },
    {
        name: 'Continental Tarmac',
        description:
            'Wide, high-grip surface allowing for 5-wide racing into corners — unlike anything in the UK.',
    },
];

const FALLBACK_TECH_FOCUS_RAW = [
    {
        icon: 'Droplets',
        title: 'Max-Flow Radiator',
        description:
            "Increased water-spray capacity for Juratek discs to combat extreme thermal energy in Bugatti's heavy braking zones.",
        color: 'text-blue-400',
    },
    {
        icon: 'Thermometer',
        title: 'Heat Management',
        description:
            'September heat requires aggressive cooling strategies. Ambient temperature is the difference between podium and DNF.',
        color: 'text-orange-400',
    },
    {
        icon: 'Settings',
        title: 'Tire Pressure Calibration',
        description:
            'Giti Tire technicians work alongside David to adjust pressures for higher track temperatures — preventing "cooked" rubber.',
        color: 'text-primary',
    },
];

const FALLBACK_EVENT_SCHEMA: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'SportsEvent',
    name: '24 Heures Camions 2026',
    startDate: '2026-09-26',
    endDate: '2026-09-27',
    eventStatus: 'https://schema.org/EventScheduled',
    location: {
        '@type': 'Place',
        name: 'Circuit Bugatti',
        address: {
            '@type': 'PostalAddress',
            addressLocality: 'Le Mans',
            addressCountry: 'FR',
        },
    },
    performer: {
        '@type': 'SportsTeam',
        name: 'Jenkins Motorsports',
    },
    description:
        'The French round of the British Truck Racing Championship and 24 Heures Camions at Le Mans.',
};

type LeMansPageProps = PageProps & {
    content: LeMansContent;
};

// Interactive Hotspot Component
function JourneyHotspot({
    location,
    isActive,
    onClick,
}: {
    location: JourneyLocation;
    isActive: boolean;
    onClick: () => void;
}) {
    const Icon = location.icon;

    return (
        <motion.button
            onClick={onClick}
            className={`group absolute z-20 -translate-x-1/2 -translate-y-1/2 transform`}
            style={{ left: `${location.position}%`, top: '50%' }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
        >
            <div className={`relative flex flex-col items-center`}>
                {/* Pulse Animation */}
                <motion.div
                    className={`absolute h-16 w-16 rounded-full ${location.color} opacity-20`}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                />

                {/* Icon Container */}
                <div
                    className={`relative h-14 w-14 rounded-full border-2 ${isActive ? 'border-white bg-white' : 'border-white/50 bg-black/80 group-hover:border-white'} flex items-center justify-center shadow-lg transition-all duration-300`}
                >
                    <Icon
                        className={`h-7 w-7 transition-colors ${isActive ? 'text-black' : location.color}`}
                    />
                </div>

                {/* City Label */}
                <span className="mt-3 font-heading text-xs font-black tracking-widest whitespace-nowrap text-white uppercase md:text-sm">
                    {location.city}
                </span>
            </div>
        </motion.button>
    );
}

// Journey Map Component
function JourneyMap({ locations }: { locations: JourneyLocation[] }) {
    const [activeLocation, setActiveLocation] = useState<string | null>(null);
    const activeData = locations.find((loc) => loc.id === activeLocation);

    return (
        <div className="relative py-16">
            {/* Map Route Container */}
            <div className="relative flex h-32 items-center md:h-40">
                {/* Animated Route Line */}
                <svg
                    className="absolute inset-0 h-full w-full"
                    preserveAspectRatio="none"
                >
                    <defs>
                        <linearGradient
                            id="routeGradient"
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="0%"
                        >
                            <stop
                                offset="0%"
                                stopColor="var(--color-primary)"
                            />
                            <stop offset="50%" stopColor="#60a5fa" />
                            <stop
                                offset="100%"
                                stopColor="var(--color-destructive)"
                            />
                        </linearGradient>
                    </defs>

                    {/* Background Track */}
                    <motion.path
                        d="M 0,80 Q 100,60 200,80 T 400,80 T 600,80 T 800,80 T 1000,80"
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="4"
                        strokeLinecap="round"
                        className="w-full"
                        style={{ vectorEffect: 'non-scaling-stroke' }}
                    />

                    {/* Animated Route */}
                    <motion.path
                        d="M 0,80 Q 100,60 200,80 T 400,80 T 600,80 T 800,80 T 1000,80"
                        fill="none"
                        stroke="url(#routeGradient)"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray="1000"
                        initial={{ strokeDashoffset: 1000 }}
                        whileInView={{ strokeDashoffset: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 2, ease: 'easeOut' }}
                        style={{ vectorEffect: 'non-scaling-stroke' }}
                    />
                </svg>

                {/* Gradient Line beneath */}
                <div className="absolute top-1/2 right-0 left-0 h-1">
                    <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-primary via-blue-400 to-destructive"
                        initial={{ scaleX: 0, originX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                    />
                </div>

                {/* Hotspots */}
                {locations.map((location) => (
                    <JourneyHotspot
                        key={location.id}
                        location={location}
                        isActive={activeLocation === location.id}
                        onClick={() =>
                            setActiveLocation(
                                activeLocation === location.id
                                    ? null
                                    : location.id,
                            )
                        }
                    />
                ))}
            </div>

            {/* Popup Panel */}
            <AnimatePresence>
                {activeData && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.3 }}
                        className="relative mt-8"
                    >
                        <div className="relative overflow-hidden border border-white/10 bg-gradient-to-br from-secondary/60 to-secondary/30 p-6 md:p-8">
                            {/* Close button */}
                            <button
                                onClick={() => setActiveLocation(null)}
                                className="absolute top-4 right-4 p-2 text-white/50 transition-colors hover:text-white"
                            >
                                <X className="h-5 w-5" />
                            </button>

                            {/* Accent Line */}
                            <div
                                className={`absolute top-0 left-0 h-1 w-full bg-gradient-to-r ${activeData.id === 'workshop' ? 'from-primary to-transparent' : activeData.id === 'ferry' ? 'from-blue-400 to-transparent' : 'from-destructive to-transparent'}`}
                            />

                            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                                {/* Left: Description */}
                                <div>
                                    <div className="mb-4 flex items-center gap-3">
                                        <div
                                            className={`rounded-full border border-white/10 bg-black/50 p-3`}
                                        >
                                            {createElement(activeData.icon, {
                                                className: `h-6 w-6 ${activeData.color}`,
                                            })}
                                        </div>
                                        <div>
                                            <span
                                                className={`text-xs tracking-widest uppercase ${activeData.color}`}
                                            >
                                                {activeData.city}
                                            </span>
                                            <h4 className="font-heading text-2xl font-bold text-white uppercase italic">
                                                {activeData.name}
                                            </h4>
                                        </div>
                                    </div>
                                    <p className="leading-relaxed text-muted-foreground">
                                        {activeData.description}
                                    </p>
                                </div>

                                {/* Right: Tasks */}
                                <div>
                                    <span className="mb-4 block text-xs tracking-widest text-white/50 uppercase">
                                        Prep Tasks
                                    </span>
                                    <ul className="space-y-3">
                                        {activeData.tasks.map((task, index) => (
                                            <motion.li
                                                key={index}
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{
                                                    delay: index * 0.1,
                                                }}
                                                className="flex items-start gap-3"
                                            >
                                                <ArrowRight
                                                    className={`mt-1 h-4 w-4 shrink-0 ${activeData.color}`}
                                                />
                                                <span className="text-sm text-white/80">
                                                    {task}
                                                </span>
                                            </motion.li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Instruction Text */}
            {!activeLocation && (
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-8 text-center text-sm text-muted-foreground"
                >
                    <span className="text-primary">Click a location</span> to
                    explore the journey logistics
                </motion.p>
            )}
        </div>
    );
}

export default function LeMans() {
    const { content } = usePage<LeMansPageProps>().props;
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: containerRef });
    const y = useTransform(scrollYProgress, [0, 1], [0, 300]);

    const journeyLocations = useMemo(() => {
        const raw =
            content?.journey_locations?.locations ?? FALLBACK_JOURNEY_RAW;

        return toJourneyLocations(raw);
    }, [content?.journey_locations?.locations]);

    const circuitFeatures =
        content?.circuit_features?.items ?? FALLBACK_CIRCUIT_FEATURES;

    const technicalFocus = useMemo(() => {
        const items =
            content?.technical_focus?.items ?? FALLBACK_TECH_FOCUS_RAW;

        return items.map((item) => ({
            ...item,
            icon: motorsportLucideIcon(item.icon),
        }));
    }, [content?.technical_focus?.items]);

    const eventSchema =
        (content?.event_schema as Record<string, unknown> | undefined) ??
        FALLBACK_EVENT_SCHEMA;

    return (
        <LandingLayout
            title="Le Mans International | 24 Heures Camions"
            description="Jenkins Motorsports takes on the world at the iconic Circuit Bugatti, Le Mans. Experience the journey from Stone to France for the 24 Heures Camions."
            image="/images/multiple_trucks_on_racing_tracks_2.jpg"
            schema={eventSchema as object}
        >
            <div ref={containerRef} className="min-h-screen bg-black">
                {/* Hero Section */}
                <div className="relative flex h-screen items-center justify-center overflow-hidden">
                    {/* Parallax Background */}
                    <motion.div className="absolute inset-0 z-0" style={{ y }}>
                        <div
                            className="h-full w-full scale-110 bg-cover bg-center"
                            style={{
                                backgroundImage:
                                    'url("/images/multiple_trucks_on_racing_tracks_2.jpg")',
                            }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
                        </div>
                    </motion.div>

                    {/* French Flag Accent */}
                    <div className="absolute top-0 right-0 left-0 z-20 flex h-2">
                        <div className="flex-1 bg-blue-600" />
                        <div className="flex-1 bg-white" />
                        <div className="flex-1 bg-red-600" />
                    </div>

                    {/* Hero Content */}
                    <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="mb-6 inline-flex items-center gap-3">
                                <Globe className="h-5 w-5 text-destructive" />
                                <span className="font-heading text-sm tracking-[0.3em] text-destructive uppercase">
                                    International Round • September 2026
                                </span>
                            </div>

                            <h1 className="mb-4 font-heading text-5xl leading-none font-black text-white uppercase italic md:text-7xl lg:text-8xl">
                                Beyond the Channel.
                                <br />
                                <span className="bg-gradient-to-r from-blue-400 via-white to-destructive bg-clip-text text-transparent">
                                    Beyond the Limit.
                                </span>
                            </h1>

                            <p className="mx-auto mt-6 max-w-3xl font-sans text-xl text-white/70 md:text-2xl">
                                Jenkins Motorsports takes on the world at the
                                iconic
                                <span className="font-semibold text-white">
                                    {' '}
                                    Circuit Bugatti, Le Mans
                                </span>
                                .
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="mt-10 flex flex-wrap justify-center gap-6"
                        >
                            <div className="flex items-center gap-2 border border-white/20 bg-black/50 px-4 py-2">
                                <Calendar className="h-4 w-4 text-primary" />
                                <span className="text-sm text-white/80">
                                    Sept 26-27, 2026
                                </span>
                            </div>
                            <div className="flex items-center gap-2 border border-white/20 bg-black/50 px-4 py-2">
                                <Users className="h-4 w-4 text-primary" />
                                <span className="text-sm text-white/80">
                                    80,000+ Spectators
                                </span>
                            </div>
                            <div className="flex items-center gap-2 border border-white/20 bg-black/50 px-4 py-2">
                                <Flag className="h-4 w-4 text-destructive" />
                                <span className="text-sm text-white/80">
                                    Rounds 26-29
                                </span>
                            </div>
                        </motion.div>
                    </div>

                    {/* Scroll Indicator */}
                    <motion.div
                        className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2"
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    >
                        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-white/30">
                            <motion.div
                                className="mt-2 h-3 w-1.5 rounded-full bg-primary"
                                animate={{ y: [0, 12, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            />
                        </div>
                    </motion.div>
                </div>

                {/* Main Content */}
                <div className="relative z-10 bg-background">
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black to-transparent" />

                    <div className="container mx-auto px-4 py-24 md:px-6">
                        {/* The Stage: Circuit Bugatti */}
                        <motion.section
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            className="mb-32"
                        >
                            <div className="mb-12 text-center">
                                <div className="mb-4 inline-flex items-center gap-3">
                                    <div className="h-px w-16 bg-gradient-to-r from-transparent to-destructive" />
                                    <span className="font-heading text-sm tracking-[0.3em] text-destructive uppercase">
                                        The Stage
                                    </span>
                                    <div className="h-px w-16 bg-gradient-to-l from-transparent to-destructive" />
                                </div>
                                <h2 className="font-heading text-4xl font-black text-white uppercase italic md:text-6xl">
                                    Circuit{' '}
                                    <span className="text-destructive">
                                        Bugatti
                                    </span>
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
                                <div className="space-y-6">
                                    <p className="text-lg leading-relaxed text-muted-foreground">
                                        While the BTRC is primarily a UK-based
                                        battle, the late-September pilgrimage to
                                        France is the
                                        <strong className="text-white">
                                            {' '}
                                            ultimate test of a team's
                                            professional infrastructure
                                        </strong>
                                        . The Bugatti Circuit is a high-speed,
                                        technical masterpiece.
                                    </p>

                                    <div className="space-y-4">
                                        {circuitFeatures.map(
                                            (feature, index) => (
                                                <motion.div
                                                    key={feature.name}
                                                    initial={{
                                                        x: -30,
                                                        opacity: 0,
                                                    }}
                                                    whileInView={{
                                                        x: 0,
                                                        opacity: 1,
                                                    }}
                                                    viewport={{ once: true }}
                                                    transition={{
                                                        delay: index * 0.1,
                                                    }}
                                                    className="border-l-4 border-destructive bg-secondary/30 p-4"
                                                >
                                                    <strong className="mb-1 block font-heading text-white uppercase">
                                                        {feature.name}
                                                    </strong>
                                                    <span className="text-sm text-muted-foreground">
                                                        {feature.description}
                                                    </span>
                                                </motion.div>
                                            ),
                                        )}
                                    </div>
                                </div>

                                <div className="relative">
                                    <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 via-white to-destructive opacity-20 blur-xl" />
                                    <div className="relative border border-white/10 bg-gradient-to-br from-secondary/40 to-secondary/20 p-8">
                                        <div className="space-y-6 text-center">
                                            <div className="inline-flex items-center gap-2 text-amber-500">
                                                <Award className="h-5 w-5" />
                                                <span className="font-heading text-sm tracking-widest uppercase">
                                                    The Stakes
                                                </span>
                                            </div>
                                            <h3 className="font-heading text-3xl font-bold text-white uppercase italic">
                                                International Visibility
                                            </h3>
                                            <p className="text-muted-foreground">
                                                This round is broadcast across
                                                European networks, positioning
                                                <span className="font-semibold text-white">
                                                    {' '}
                                                    Morris Lubricants
                                                </span>{' '}
                                                and
                                                <span className="font-semibold text-white">
                                                    {' '}
                                                    Giti Tire
                                                </span>{' '}
                                                on a global stage.
                                            </p>
                                            <div className="border-t border-white/10 pt-4">
                                                <span className="text-xs tracking-widest text-white/50 uppercase">
                                                    24 Heures Camions • Le Mans
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.section>

                        {/* Journey Map Section */}
                        <motion.section
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            className="mb-32"
                        >
                            <div className="mb-12 text-center">
                                <div className="mb-4 inline-flex items-center gap-3">
                                    <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary" />
                                    <span className="font-heading text-sm tracking-[0.3em] text-primary uppercase">
                                        The Journey
                                    </span>
                                    <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary" />
                                </div>
                                <h2 className="mb-4 font-heading text-4xl font-black text-white uppercase italic md:text-6xl">
                                    Moving a{' '}
                                    <span className="text-primary">Titan</span>
                                </h2>
                                <p className="mx-auto max-w-2xl text-muted-foreground">
                                    Taking a 1,160 BHP racing truck across the
                                    English Channel is a feat of precision
                                    logistics. The Stone workshop becomes a
                                    command center weeks before the green light.
                                </p>
                            </div>

                            <JourneyMap locations={journeyLocations} />

                            {/* Logistics Details */}
                            <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
                                <motion.div
                                    initial={{ y: 30, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    viewport={{ once: true }}
                                    className="border border-white/10 bg-gradient-to-b from-secondary/30 to-transparent p-6 text-center"
                                >
                                    <Package className="mx-auto mb-4 h-10 w-10 text-primary" />
                                    <h4 className="mb-2 font-heading text-lg font-bold text-white uppercase">
                                        The Cargo
                                    </h4>
                                    <p className="text-sm text-muted-foreground">
                                        The #69 MAN, mobile workshop, and
                                        hospitality suite loaded onto
                                        specialized haulers.
                                    </p>
                                </motion.div>

                                <motion.div
                                    initial={{ y: 30, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 }}
                                    className="border border-white/10 bg-gradient-to-b from-secondary/30 to-transparent p-6 text-center"
                                >
                                    <FileText className="mx-auto mb-4 h-10 w-10 text-blue-400" />
                                    <h4 className="mb-2 font-heading text-lg font-bold text-white uppercase">
                                        Customs & Compliance
                                    </h4>
                                    <p className="text-sm text-muted-foreground">
                                        Precision documentation for pressurized
                                        water-cooling tanks and specialized ZF
                                        gearboxes.
                                    </p>
                                </motion.div>

                                <motion.div
                                    initial={{ y: 30, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 }}
                                    className="border border-white/10 bg-gradient-to-b from-secondary/30 to-transparent p-6 text-center"
                                >
                                    <Truck className="mx-auto mb-4 h-10 w-10 text-destructive" />
                                    <h4 className="mb-2 font-heading text-lg font-bold text-white uppercase">
                                        The Village
                                    </h4>
                                    <p className="text-sm text-muted-foreground">
                                        A high-tech footprint designed to host
                                        international partners and provide
                                        sterile engine tear-down environment.
                                    </p>
                                </motion.div>
                            </div>
                        </motion.section>

                        {/* Technical Focus: The Heat */}
                        <motion.section
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            className="mb-32"
                        >
                            <div className="mb-12 text-center">
                                <div className="mb-4 inline-flex items-center gap-3">
                                    <div className="h-px w-16 bg-gradient-to-r from-transparent to-orange-400" />
                                    <span className="font-heading text-sm tracking-[0.3em] text-orange-400 uppercase">
                                        Technical Focus
                                    </span>
                                    <div className="h-px w-16 bg-gradient-to-l from-transparent to-orange-400" />
                                </div>
                                <h2 className="font-heading text-4xl font-black text-white uppercase italic md:text-6xl">
                                    The Heat of{' '}
                                    <span className="text-orange-400">
                                        France
                                    </span>
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                                {technicalFocus.map((item, index) => (
                                    <motion.div
                                        key={item.title}
                                        initial={{ y: 30, opacity: 0 }}
                                        whileInView={{ y: 0, opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className="group border border-white/10 bg-gradient-to-b from-secondary/30 to-transparent p-8 transition-colors hover:border-white/30"
                                    >
                                        <div
                                            className={`mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-black/50 transition-transform group-hover:scale-110`}
                                        >
                                            {createElement(item.icon, {
                                                className: `h-8 w-8 ${item.color}`,
                                            })}
                                        </div>
                                        <h3 className="mb-3 font-heading text-xl font-bold text-white uppercase italic">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm leading-relaxed text-muted-foreground">
                                            {item.description}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Call-out Box */}
                            <motion.div
                                initial={{ y: 30, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                className="mt-12 border-l-4 border-orange-400 bg-gradient-to-r from-orange-500/10 via-orange-500/5 to-transparent p-6 md:p-8"
                            >
                                <p className="text-lg text-white italic">
                                    "For a 5.5-tonne truck, ambient temperature
                                    is the difference between a podium and a
                                    DNF. September in Le Mans can bring intense
                                    heat — and we prepare for the worst."
                                </p>
                                <span className="mt-2 block text-sm text-muted-foreground">
                                    — 2026 Le Mans Technical Brief
                                </span>
                            </motion.div>
                        </motion.section>

                        {/* The Fan Experience */}
                        <motion.section
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            className="mb-32"
                        >
                            <div className="mb-12 text-center">
                                <div className="mb-4 inline-flex items-center gap-3">
                                    <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber-500" />
                                    <span className="font-heading text-sm tracking-[0.3em] text-amber-500 uppercase">
                                        The Experience
                                    </span>
                                    <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber-500" />
                                </div>
                                <h2 className="font-heading text-4xl font-black text-white uppercase italic md:text-6xl">
                                    24 Heures{' '}
                                    <span className="text-amber-500">
                                        Camions
                                    </span>
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
                                {/* Night Race Visual */}
                                <motion.div
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    whileInView={{ scale: 1, opacity: 1 }}
                                    viewport={{ once: true }}
                                    className="relative"
                                >
                                    <div className="absolute -inset-4 bg-gradient-to-br from-primary/30 via-transparent to-amber-500/30 blur-2xl" />
                                    <div className="relative overflow-hidden border border-white/10 bg-gradient-to-br from-secondary/60 to-black p-8">
                                        {/* Night sky effect */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />

                                        <div className="relative space-y-6 text-center">
                                            <motion.div
                                                animate={{
                                                    opacity: [0.5, 1, 0.5],
                                                }}
                                                transition={{
                                                    duration: 2,
                                                    repeat: Infinity,
                                                }}
                                            >
                                                <Moon className="mx-auto h-16 w-16 text-amber-400" />
                                            </motion.div>

                                            <h3 className="font-heading text-3xl font-bold text-white uppercase italic">
                                                The Night Race
                                            </h3>

                                            <p className="leading-relaxed text-muted-foreground">
                                                Nothing compares to the sight of
                                                the{' '}
                                                <span className="font-semibold text-primary">
                                                    #69 MAN
                                                </span>
                                                , lit in Jenkins Blue, glowing
                                                under the floodlights of the
                                                <span className="text-white">
                                                    {' '}
                                                    Dunlop Bridge
                                                </span>{' '}
                                                as the turbocharger screams
                                                through the French night.
                                            </p>

                                            {/* Simulated lights */}
                                            <div className="flex justify-center gap-2 pt-4">
                                                {[...Array(5)].map((_, i) => (
                                                    <motion.div
                                                        key={i}
                                                        className="h-2 w-2 rounded-full bg-primary"
                                                        animate={{
                                                            opacity: [
                                                                0.3, 1, 0.3,
                                                            ],
                                                        }}
                                                        transition={{
                                                            duration: 1,
                                                            repeat: Infinity,
                                                            delay: i * 0.2,
                                                        }}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* B2B Hospitality */}
                                <div className="space-y-6">
                                    <div className="mb-4 flex items-center gap-4">
                                        <div className="rounded-full bg-amber-500/20 p-3">
                                            <Users className="h-8 w-8 text-amber-500" />
                                        </div>
                                        <span className="font-heading text-2xl font-bold tracking-widest text-amber-500 uppercase">
                                            B2B Hospitality
                                        </span>
                                    </div>

                                    <p className="text-lg leading-relaxed text-muted-foreground">
                                        Le Mans is famous for its atmosphere.
                                        From the "Truck Show" parades to the
                                        nighttime festivities, it is the most{' '}
                                        <strong className="text-white">
                                            visceral fan experience
                                        </strong>{' '}
                                        in the world of heavy motorsport.
                                    </p>

                                    <div className="border border-white/10 bg-secondary/30 p-6">
                                        <h4 className="mb-3 font-heading text-lg font-bold text-white uppercase">
                                            European Summit
                                        </h4>
                                        <p className="text-sm text-muted-foreground">
                                            We host a dedicated summit for our
                                            sponsors, allowing UK-based partners
                                            to network with
                                            <strong className="text-white">
                                                {' '}
                                                continental distributors
                                            </strong>{' '}
                                            in our private trackside suite.
                                        </p>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="flex-1 border border-white/10 bg-black/50 p-4 text-center">
                                            <Camera className="mx-auto mb-2 h-6 w-6 text-primary" />
                                            <span className="text-xs tracking-widest text-white/60 uppercase">
                                                Truck Show Parades
                                            </span>
                                        </div>
                                        <div className="flex-1 border border-white/10 bg-black/50 p-4 text-center">
                                            <Sun className="mx-auto mb-2 h-6 w-6 text-amber-400" />
                                            <span className="text-xs tracking-widest text-white/60 uppercase">
                                                Nighttime Festivities
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.section>

                        {/* CTA Section */}
                        <motion.section
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            className="border border-destructive/30 bg-gradient-to-r from-destructive/20 via-destructive/10 to-transparent p-8 md:p-12"
                        >
                            <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
                                <div>
                                    <div className="mb-2 flex items-center gap-2">
                                        <Globe className="h-5 w-5 text-destructive" />
                                        <span className="font-heading text-sm tracking-widest text-destructive uppercase">
                                            September 26-27, 2026
                                        </span>
                                    </div>
                                    <h3 className="mb-4 font-heading text-3xl font-bold text-white uppercase italic md:text-4xl">
                                        Join Us in Le Mans
                                    </h3>
                                    <p className="max-w-xl text-muted-foreground">
                                        Experience the 24 Heures Camions
                                        firsthand. Partner with Jenkins
                                        Motorsports for exclusive trackside
                                        access and B2B networking opportunities.
                                    </p>
                                </div>
                                <div className="flex gap-4">
                                    <Button
                                        className="bg-destructive px-8 py-6 font-heading font-bold text-white uppercase transition-colors hover:bg-white hover:text-destructive"
                                        asChild
                                    >
                                        <Link href="/partners">
                                            Partner With Us
                                            <ChevronRight className="ml-2 h-5 w-5" />
                                        </Link>
                                    </Button>
                                    <Button
                                        variant="outline"
                                        className="border-white/30 px-8 py-6 font-heading font-bold text-white uppercase transition-colors hover:bg-white hover:text-black"
                                        asChild
                                    >
                                        <Link href="/season">
                                            Full 2026 Calendar
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </motion.section>
                    </div>
                </div>
            </div>
        </LandingLayout>
    );
}
