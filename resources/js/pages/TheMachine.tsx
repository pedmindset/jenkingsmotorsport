import type { PageProps } from '@inertiajs/core';
import { usePage } from '@inertiajs/react';
import {
    AnimatePresence,
    motion,
    useScroll,
    useTransform,
} from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
    Activity,
    ChevronDown,
    Cog,
    Compass,
    Droplets,
    Eye,
    Gauge,
    History,
    Medal,
    Scale,
    Settings,
    Shield,
    Target,
    Truck,
    Wrench,
    Zap,
} from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import LandingLayout from '@/layouts/LandingLayout';
import { motorsportLucideIcon } from '@/lib/motorsport-icons';
import type { VehiclePayload, VehicleSpecRow } from '@/types/motorsport';

type MachinePageProps = PageProps & {
    vehicle: VehiclePayload;
    techSpecs: VehicleSpecRow[];
};

export default function TheMachine() {
    const {
        appUrl,
        vehicle,
        techSpecs: specRows,
    } = usePage<MachinePageProps>().props;
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: containerRef });
    const y = useTransform(scrollYProgress, [0, 1], [0, 500]);

    // "Rumble" effect state
    const isIdling = true;
    // Water spray animation state
    const [showWaterSpray, setShowWaterSpray] = useState(false);

    const heroImagePath =
        vehicle?.heroImagePath ?? '/images/dave_truck_on_racing_tracks_2.jpg';

    const techSpecs = useMemo(() => {
        if (specRows.length > 0) {
            return specRows.map((s) => ({
                label: s.label,
                value: s.value,
                icon: motorsportLucideIcon(s.iconKey),
            }));
        }

        const fallback: Array<{
            label: string;
            value: string;
            icon: LucideIcon;
        }> = [
            {
                label: 'Engine',
                value: 'MAN D26 Six-Cylinder Diesel Turbocharged',
                icon: Zap,
            },
            { label: 'Displacement', value: '12.4 Litres', icon: Gauge },
            {
                label: 'Power Output',
                value: '1,160 BHP (Tested)',
                icon: Activity,
            },
            {
                label: 'Transmission',
                value: 'ZF Manual 16-Speed Synchromesh',
                icon: Cog,
            },
            {
                label: 'Weight',
                value: '5,500 kg (Regulation Minimum)',
                icon: Scale,
            },
            {
                label: 'Axle Setup',
                value: 'MD106 / MD107 with SYN2001K / SYN2002K',
                icon: Settings,
            },
        ];

        return fallback;
    }, [specRows]);

    const truckSchema = {
        '@context': 'https://schema.org/',
        '@type': 'Vehicle',
        name: '#69 MAN TGX Racing Truck',
        description:
            'The 1,160 BHP MAN TGX racing truck driven by Dave Jenkins. Features a MAN D26 engine, ZF 16-speed manual transmission, and custom Jenkins Motorsport engineering.',
        image: `${appUrl}${heroImagePath}`,
        brand: {
            '@type': 'Brand',
            name: 'MAN',
        },
        manufacturer: {
            '@type': 'Organization',
            name: 'Jenkins Motorsports',
        },
        model: 'TGX',
        vehicleConfiguration: 'Racing Truck',
        vehicleEngine: {
            '@type': 'EngineSpecification',
            engineType: 'MAN D26 Six-Cylinder Diesel Turbocharged',
            enginePower: '1160 BHP',
            engineDisplacement: '12.4 Litres',
        },
    };

    return (
        <LandingLayout
            title="The Machine | #69 MAN TGX"
            description="Discover the 1,160 BHP MAN TGX #69. A 5.5-tonne racing beast engineered by Jenkins Motorsports. See the specs, the engine, and the technology behind British Truck Racing's finest."
            image={heroImagePath}
            schema={truckSchema}
        >
            <div ref={containerRef} className="min-h-screen bg-black">
                {/* Hero Banner with "Rumble" Animation */}
                <div className="relative flex h-screen items-center justify-center overflow-hidden">
                    {/* Parallax Wrapper */}
                    <motion.div className="absolute inset-0 z-0" style={{ y }}>
                        {/* Rumble Animation */}
                        <motion.div
                            className="h-full w-full scale-120 bg-cover bg-center"
                            style={{
                                backgroundImage: `url("${heroImagePath}")`,
                            }}
                            animate={
                                isIdling
                                    ? {
                                          x: [-1, 1, -1],
                                          y: [-1, 1, -1],
                                      }
                                    : {}
                            }
                            transition={{
                                duration: 0.2,
                                repeat: Infinity,
                                repeatType: 'mirror',
                                ease: 'linear',
                            }}
                        >
                            <div className="absolute inset-0 bg-black/50" />
                        </motion.div>
                    </motion.div>

                    {/* Speed Lines Overlay */}
                    <div className="pointer-events-none absolute inset-0 z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />

                    <div className="relative z-10 px-4 text-center">
                        <motion.div
                            initial={{
                                scale: 3,
                                opacity: 0,
                                filter: 'blur(20px)',
                            }}
                            animate={{
                                scale: 1,
                                opacity: 1,
                                filter: 'blur(0px)',
                            }}
                            transition={{ duration: 0.8, ease: 'circOut' }}
                        >
                            <div className="mb-4">
                                <span className="inline-block border border-primary/50 bg-primary/20 px-6 py-2 font-heading text-lg tracking-widest text-primary uppercase">
                                    #69 MAN TGX
                                </span>
                            </div>
                            <h1 className="mb-2 cursor-default font-heading text-8xl leading-none font-black text-white uppercase italic transition-all select-none hover:bg-gradient-to-t hover:from-primary hover:to-white hover:bg-clip-text hover:text-transparent md:text-[10rem]">
                                <motion.span
                                    animate={{ skewX: [0, -5, 0] }}
                                    transition={{
                                        duration: 0.2,
                                        repeat: Infinity,
                                        repeatDelay: 2,
                                    }}
                                    className="inline-block"
                                >
                                    1,160
                                </motion.span>
                                <span className="ml-4 text-6xl text-primary md:text-8xl">
                                    BHP
                                </span>
                            </h1>
                        </motion.div>

                        <motion.p
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="font-heading text-2xl font-bold tracking-widest text-white/80 uppercase md:text-4xl"
                        >
                            <span className="mr-2 inline-block animate-pulse text-destructive">
                                ●
                            </span>
                            Built & Driven by Dave Jenkins
                        </motion.p>

                        <motion.p
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 0.6 }}
                            transition={{ delay: 0.7 }}
                            className="mx-auto mt-4 max-w-2xl text-lg text-white/50"
                        >
                            Not just the driver — the lead engineer. Handcrafted
                            in Stone, Staffordshire.
                        </motion.p>
                    </div>

                    {/* Scroll Indicator */}
                    <motion.div
                        className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2"
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    >
                        <ChevronDown className="h-8 w-8 text-primary opacity-50" />
                    </motion.div>
                </div>

                {/* Main Content Area */}
                <div className="relative z-10 bg-background">
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black to-transparent" />

                    <div className="container mx-auto px-4 py-32 md:px-6">
                        {/* Technical Specifications - Full Tech Sheet */}
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            className="mb-48"
                        >
                            <div className="mb-16 text-center">
                                <div className="mb-6 inline-flex items-center gap-3">
                                    <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary" />
                                    <span className="font-heading text-sm tracking-[0.3em] text-primary uppercase">
                                        BTRC Division 1 Specification
                                    </span>
                                    <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary" />
                                </div>
                                <h2 className="font-heading text-5xl font-black text-white uppercase italic md:text-6xl">
                                    Official{' '}
                                    <span className="text-primary">
                                        Tech Sheet
                                    </span>
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                                {techSpecs.map((spec, index) => (
                                    <motion.div
                                        key={spec.label}
                                        initial={{ y: 30, opacity: 0 }}
                                        whileInView={{ y: 0, opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className="group relative border border-white/10 bg-gradient-to-br from-secondary/30 to-secondary/10 p-6 transition-all duration-300 hover:border-primary/50"
                                    >
                                        <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-primary/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                                        <spec.icon className="mb-4 h-6 w-6 text-primary/50" />
                                        <span className="mb-2 block text-xs tracking-widest text-muted-foreground uppercase">
                                            {spec.label}
                                        </span>
                                        <span className="block font-heading text-lg font-bold text-white">
                                            {spec.value}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Highlight: The transmission */}
                            <motion.div
                                initial={{ y: 30, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                className="mt-8 border-l-4 border-primary bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-6"
                            >
                                <p className="leading-relaxed text-muted-foreground">
                                    <strong className="text-white">
                                        The Manual Advantage:
                                    </strong>{' '}
                                    In a world of semi-automatics, Dave's ZF
                                    16-Speed Manual Synchromesh gearbox requires
                                    immense physical effort and precision. Every
                                    gear change during a 15-minute sprint is
                                    pure mechanical engagement — no paddle
                                    shifters, no assists.
                                </p>
                            </motion.div>
                        </motion.div>

                        {/* Featured Video Section */}
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            className="mb-48"
                        >
                            <div className="mb-12 text-center">
                                <div className="mb-6 inline-flex items-center gap-3">
                                    <div className="h-px w-16 bg-gradient-to-r from-transparent to-destructive" />
                                    <span className="font-heading text-sm tracking-[0.3em] text-destructive uppercase">
                                        See It In Action
                                    </span>
                                    <div className="h-px w-16 bg-gradient-to-l from-transparent to-destructive" />
                                </div>
                                <h2 className="font-heading text-5xl font-black text-white uppercase italic md:text-6xl">
                                    The{' '}
                                    <span className="text-destructive">
                                        Beast
                                    </span>{' '}
                                    Unleashed
                                </h2>
                            </div>

                            <div className="relative mx-auto max-w-5xl">
                                {/* Decorative frame */}
                                <div className="absolute -inset-2 bg-gradient-to-r from-primary via-destructive to-primary opacity-20 blur-xl" />
                                <div className="absolute -inset-px bg-gradient-to-r from-primary/50 via-transparent to-destructive/50" />

                                {/* Video container */}
                                <div className="relative bg-black p-1">
                                    <div className="aspect-video w-full">
                                        <iframe
                                            className="h-full w-full"
                                            src="https://www.youtube.com/embed/r0DeCHtDJAk?rel=0&modestbranding=1"
                                            title="Jenkins Motorsport #69 MAN TGX in Action"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                            allowFullScreen
                                        />
                                    </div>
                                </div>

                                {/* Corner accents */}
                                <div className="absolute top-0 left-0 h-8 w-8 -translate-x-2 -translate-y-2 border-t-2 border-l-2 border-primary" />
                                <div className="absolute top-0 right-0 h-8 w-8 translate-x-2 -translate-y-2 border-t-2 border-r-2 border-destructive" />
                                <div className="absolute bottom-0 left-0 h-8 w-8 -translate-x-2 translate-y-2 border-b-2 border-l-2 border-destructive" />
                                <div className="absolute right-0 bottom-0 h-8 w-8 translate-x-2 translate-y-2 border-r-2 border-b-2 border-primary" />
                            </div>

                            <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-muted-foreground">
                                Watch the #69 MAN TGX tear up the track. 1,160
                                BHP of raw power, 5.5 tonnes of precision
                                engineering.
                            </p>
                        </motion.div>

                        {/* The Powerplant - Enhanced Section */}
                        <div className="mb-48 grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
                            <motion.div
                                initial={{ x: -100, opacity: 0 }}
                                whileInView={{ x: 0, opacity: 1 }}
                                viewport={{ once: true, margin: '-10%' }}
                                transition={{
                                    type: 'spring',
                                    bounce: 0.4,
                                    duration: 1,
                                }}
                                className="space-y-6"
                            >
                                <div className="mb-2 flex items-center gap-4">
                                    <div className="rounded-full bg-primary/20 p-3">
                                        <Zap className="h-8 w-8 text-primary" />
                                    </div>
                                    <span className="font-heading text-2xl font-bold tracking-widest text-primary uppercase">
                                        The Heart
                                    </span>
                                </div>
                                <h2 className="font-heading text-6xl leading-tight font-black text-white uppercase italic">
                                    MAN D26 <br />
                                    <span className="text-stroke-white text-transparent">
                                        Power Unit
                                    </span>
                                </h2>
                                <p className="border-l-2 border-primary/50 pl-6 text-lg leading-relaxed text-muted-foreground">
                                    At the core lies a highly evolved{' '}
                                    <strong className="text-white">
                                        12.4-litre MAN D26 six-cylinder diesel
                                        turbocharged
                                    </strong>{' '}
                                    unit. While many racing engines are pure
                                    custom builds, this is a modified version of
                                    the heavy-haulage powerplant — tuned to
                                    produce exactly{' '}
                                    <strong className="text-primary">
                                        1,160 BHP
                                    </strong>{' '}
                                    (tested output).
                                </p>
                                <p className="text-lg font-bold text-white italic">
                                    Mated to a{' '}
                                    <span className="text-primary">
                                        ZF Manual 16-Speed
                                    </span>{' '}
                                    Synchromesh gearbox. No paddle shifters.
                                    Pure mechanical engagement.
                                </p>

                                <div className="grid grid-cols-2 gap-4 pt-4">
                                    <div className="-skew-x-6 border border-white/10 bg-secondary/30 p-6">
                                        <span className="block skew-x-6 font-heading text-4xl font-bold text-white">
                                            1,160
                                            <span className="ml-1 text-sm text-primary">
                                                BHP
                                            </span>
                                        </span>
                                        <span className="skew-x-6 text-xs tracking-widest text-muted-foreground uppercase">
                                            Tested Power
                                        </span>
                                    </div>
                                    <div className="-skew-x-6 border border-white/10 bg-secondary/30 p-6">
                                        <span className="block skew-x-6 font-heading text-4xl font-bold text-white">
                                            5,500
                                            <span className="ml-1 text-sm text-primary">
                                                kg
                                            </span>
                                        </span>
                                        <span className="skew-x-6 text-xs tracking-widest text-muted-foreground uppercase">
                                            Min Weight
                                        </span>
                                    </div>
                                    <div className="col-span-2 -skew-x-6 border border-white/10 bg-secondary/30 p-4">
                                        <span className="block skew-x-6 font-heading text-xl font-bold text-white">
                                            MD106 / MD107 — SYN2001K / SYN2002K
                                        </span>
                                        <span className="skew-x-6 text-xs tracking-widest text-muted-foreground uppercase">
                                            Specialized Racing Axle
                                            Configuration
                                        </span>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ scale: 0.8, opacity: 0, rotate: 5 }}
                                whileInView={{
                                    scale: 1,
                                    opacity: 1,
                                    rotate: 0,
                                }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="relative h-full min-h-[500px]"
                            >
                                <div className="absolute inset-0 z-0 translate-x-4 translate-y-4 transform bg-primary" />
                                <img
                                    src="/images/team_working_on_truck.jpg"
                                    alt="Dave Jenkins Engineering the #69 MAN TGX"
                                    className="relative z-10 h-full w-full object-cover shadow-2xl grayscale transition-all duration-500 hover:grayscale-0"
                                />
                                <motion.div
                                    className="absolute -bottom-10 -left-10 z-20 border border-primary bg-black p-6"
                                    initial={{ y: 20, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                >
                                    <Wrench className="h-12 w-12 text-primary" />
                                    <p className="mt-2 text-xs tracking-wider text-white/50 uppercase">
                                        Stone Workshop
                                    </p>
                                </motion.div>
                            </motion.div>
                        </div>

                        {/* Water-Cooled Braking with Interactive Element */}
                        <div className="mb-48 grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
                            <motion.div
                                className="group relative order-2 flex h-full min-h-[400px] items-center justify-center overflow-hidden border border-white/10 bg-secondary/10 p-8 lg:order-1"
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                            >
                                <div className="absolute inset-0 bg-blue-500/5 transition-colors duration-500 group-hover:bg-blue-500/10" />

                                {/* Water Spray Animation */}
                                <AnimatePresence>
                                    {showWaterSpray && (
                                        <motion.div
                                            className="pointer-events-none absolute inset-0"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                        >
                                            {[...Array(20)].map((_, i) => (
                                                <motion.div
                                                    key={i}
                                                    className="absolute h-1 w-1 rounded-full bg-blue-400"
                                                    initial={{
                                                        left: '50%',
                                                        top: '50%',
                                                        opacity: 1,
                                                    }}
                                                    animate={{
                                                        left: `${(i * 37) % 100}%`,
                                                        top: `${(i * 53) % 100}%`,
                                                        opacity: 0,
                                                        scale: [1, 3, 0],
                                                    }}
                                                    transition={{
                                                        duration: 1.5,
                                                        delay: i * 0.05,
                                                        ease: 'easeOut',
                                                    }}
                                                />
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <motion.div
                                    animate={{
                                        y: showWaterSpray ? 0 : [0, 20, 0],
                                        opacity: showWaterSpray
                                            ? 1
                                            : [0.5, 1, 0.5],
                                        scale: showWaterSpray
                                            ? 1.2
                                            : [1, 1.1, 1],
                                    }}
                                    transition={{
                                        duration: showWaterSpray ? 0.3 : 3,
                                        repeat: showWaterSpray ? 0 : Infinity,
                                        ease: 'easeInOut',
                                    }}
                                >
                                    <Droplets
                                        className={`h-64 w-64 transition-colors duration-300 ${showWaterSpray ? 'text-blue-400' : 'text-blue-500/20'}`}
                                    />
                                </motion.div>

                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-center">
                                        <span className="mb-4 block font-heading text-4xl font-bold text-white uppercase mix-blend-overlay">
                                            Juratek Discs
                                            <br />
                                            Water-Cooled
                                        </span>
                                        <button
                                            onClick={() => {
                                                setShowWaterSpray(true);
                                                setTimeout(
                                                    () =>
                                                        setShowWaterSpray(
                                                            false,
                                                        ),
                                                    2000,
                                                );
                                            }}
                                            className="border border-blue-500/50 bg-blue-500/20 px-6 py-3 font-heading text-sm tracking-widest text-blue-400 uppercase transition-all hover:scale-105 hover:bg-blue-500/30 active:scale-95"
                                        >
                                            <Droplets className="mr-2 inline h-4 w-4" />
                                            Activate Spray
                                        </button>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                className="order-1 space-y-6 lg:order-2"
                                initial={{ x: 100, opacity: 0 }}
                                whileInView={{ x: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            >
                                <div className="mb-2 flex items-center gap-4">
                                    <div className="rounded-full bg-destructive/20 p-3">
                                        <Gauge className="h-8 w-8 text-destructive" />
                                    </div>
                                    <span className="font-heading text-2xl font-bold tracking-widest text-destructive uppercase">
                                        Thermal Management
                                    </span>
                                </div>
                                <h2 className="font-heading text-5xl leading-tight font-black text-white uppercase italic">
                                    Water-Cooled <br /> Stopping Power
                                </h2>
                                <p className="text-lg leading-relaxed text-muted-foreground">
                                    Stopping a 5.5-tonne machine from 100 mph
                                    into a hairpin corner generates enough
                                    thermal energy to melt standard rotors. Dave
                                    manually triggers water onto the{' '}
                                    <strong className="text-white">
                                        Juratek discs
                                    </strong>{' '}
                                    to keep them from overheating.
                                </p>
                                <ul className="mt-8 space-y-4">
                                    {[
                                        {
                                            title: 'The System',
                                            text: 'High-pressure water jets cooling the brake discs in real-time.',
                                        },
                                        {
                                            title: 'The Control',
                                            text: 'Manual activation by the driver — precision timing critical.',
                                        },
                                        {
                                            title: 'The Result',
                                            text: 'Zero brake fade. Late braking domination into every corner.',
                                        },
                                    ].map((item, i) => (
                                        <motion.li
                                            key={i}
                                            initial={{ x: 50, opacity: 0 }}
                                            whileInView={{ x: 0, opacity: 1 }}
                                            transition={{ delay: i * 0.2 }}
                                            className="flex flex-col border-l-4 border-destructive bg-secondary/40 p-4"
                                        >
                                            <strong className="mb-1 text-sm tracking-wider text-white uppercase">
                                                {item.title}
                                            </strong>
                                            <span className="text-muted-foreground">
                                                {item.text}
                                            </span>
                                        </motion.li>
                                    ))}
                                </ul>
                            </motion.div>
                        </div>

                        {/* Balance of Performance - Air Restrictors */}
                        <div className="mb-48 grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
                            <motion.div
                                initial={{ x: -50, opacity: 0 }}
                                whileInView={{ x: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                className="space-y-6"
                            >
                                <div className="mb-2 flex items-center gap-4">
                                    <div className="rounded-full bg-amber-500/20 p-3">
                                        <Target className="h-8 w-8 text-amber-500" />
                                    </div>
                                    <span className="font-heading text-2xl font-bold tracking-widest text-amber-500 uppercase">
                                        2026 BTRC Regulation
                                    </span>
                                </div>
                                <h2 className="font-heading text-5xl leading-tight font-black text-white uppercase italic">
                                    The Weight of <br />{' '}
                                    <span className="text-amber-500">
                                        Success
                                    </span>
                                </h2>
                                <p className="text-lg leading-relaxed text-muted-foreground">
                                    For the 2026 season, the BTRC has introduced
                                    a "Balance of Performance" rule using turbo
                                    air restrictors. Because Dave finished{' '}
                                    <strong className="text-white">
                                        3rd in the 2025 Championship
                                    </strong>
                                    , his truck must start the season with a
                                    mandatory restriction.
                                </p>
                                <p className="border-l-4 border-amber-500 pl-4 text-lg font-bold text-white italic">
                                    "It's like trying to run a marathon
                                    breathing through a straw. The faster you
                                    are, the more the regulations try to choke
                                    your engine. So we engineer our way out."
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    Success has a cost — but it also proves
                                    Dave's engineering prowess. Breaking through
                                    the handicap is the ultimate testament to
                                    the team's skill.
                                </p>
                            </motion.div>
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                viewport={{ once: true }}
                                className="relative border border-white/10 bg-gradient-to-br from-secondary/30 to-secondary/10 p-8"
                            >
                                <div className="absolute top-0 right-0 -mt-4 -mr-4 skew-x-[-12deg] bg-amber-500 p-4 font-heading font-bold text-black uppercase">
                                    <span className="skew-x-[12deg]">
                                        Regulation 2026
                                    </span>
                                </div>
                                <div className="space-y-6 text-center">
                                    <div className="relative mx-auto mb-4 flex inline-block h-48 w-48 items-center justify-center rounded-full border-4 border-dashed border-white/30 p-8">
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{
                                                duration: 20,
                                                repeat: Infinity,
                                                ease: 'linear',
                                            }}
                                            className="absolute inset-0 rounded-full border-2 border-dashed border-amber-500/30"
                                        />
                                        <div className="flex h-full w-full items-center justify-center rounded-full border-[16px] border-amber-500 bg-black">
                                            <span className="font-heading text-3xl text-white">
                                                67mm
                                            </span>
                                        </div>
                                    </div>
                                    <h3 className="font-heading text-2xl text-white uppercase italic">
                                        Air Restrictor
                                    </h3>
                                    <p className="mx-auto max-w-sm text-sm text-muted-foreground">
                                        Physical restriction on the turbocharger
                                        inlet mandated by BTRC based on
                                        Championship standing. The price of
                                        podium finishes.
                                    </p>
                                </div>
                            </motion.div>
                        </div>

                        {/* The Cockpit Paradox & Geometry */}
                        <div className="mb-48 grid grid-cols-1 gap-8 md:grid-cols-2">
                            {/* Stock Paradox */}
                            <motion.div
                                initial={{ y: 50, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                className="group relative overflow-hidden border border-white/10 bg-gradient-to-br from-secondary/30 to-secondary/10 p-8 transition-colors hover:border-primary/50"
                            >
                                <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-primary to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                                <Eye className="absolute top-4 right-4 h-12 w-12 text-white/20 transition-colors group-hover:text-primary/30" />
                                <h3 className="mb-4 font-heading text-3xl font-bold text-white uppercase italic">
                                    The "Stock" Paradox
                                </h3>
                                <p className="mb-6 text-muted-foreground">
                                    A surprising fact: Under BTRC regulations,
                                    the main body of the dashboard and the{' '}
                                    <strong className="text-white">
                                        standard instrument binnacle must remain
                                        in their original positions
                                    </strong>
                                    .
                                </p>
                                <p className="mb-4 text-sm text-muted-foreground">
                                    Inside the carbon-fiber roll cage, you'll
                                    find the standard MAN speedometer and rev
                                    counter clocks. A 1,160 BHP monster that,
                                    from the driver's seat, still looks like a
                                    road hauler.
                                </p>
                                <div className="flex items-center gap-3 border-t border-white/10 pt-4">
                                    <Truck className="h-5 w-5 text-primary" />
                                    <span className="text-xs tracking-widest text-white/60 uppercase">
                                        OEM Interior Mandate
                                    </span>
                                </div>
                            </motion.div>

                            {/* Steering Geometry */}
                            <motion.div
                                initial={{ y: 50, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="group relative overflow-hidden border border-white/10 bg-gradient-to-br from-secondary/30 to-secondary/10 p-8 transition-colors hover:border-destructive/50"
                            >
                                <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-destructive to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                                <Compass className="absolute top-4 right-4 h-12 w-12 text-white/20 transition-colors group-hover:text-destructive/30" />
                                <h3 className="mb-4 font-heading text-3xl font-bold text-white uppercase italic">
                                    2026 Steering Geometry
                                </h3>
                                <ul className="space-y-4">
                                    <li className="flex items-center justify-between border-b border-white/10 pb-2">
                                        <span className="text-xs tracking-widest text-muted-foreground uppercase">
                                            Max Castor Angle
                                        </span>
                                        <span className="font-heading text-xl font-bold text-white">
                                            30&deg;
                                        </span>
                                    </li>
                                    <li className="flex items-center justify-between border-b border-white/10 pb-2">
                                        <span className="text-xs tracking-widest text-muted-foreground uppercase">
                                            Max Positive Camber
                                        </span>
                                        <span className="font-heading text-xl font-bold text-white">
                                            +3&deg;
                                        </span>
                                    </li>
                                </ul>
                                <p className="mt-4 text-sm text-muted-foreground">
                                    <strong className="text-white">
                                        Why it matters:
                                    </strong>{' '}
                                    These limits restrict how "pointy" the truck
                                    can feel, forcing Dave to rely on his
                                    suspension setup and tire management to
                                    rotate a 5.5-tonne machine through tight
                                    chicanes.
                                </p>
                            </motion.div>
                        </div>

                        {/* Safety & Professional Details */}
                        <div className="mb-48 grid grid-cols-1 gap-8 lg:grid-cols-3">
                            {/* Safety Cell */}
                            <motion.div
                                className="relative overflow-hidden border border-white/5 bg-gradient-to-b from-secondary/20 to-black p-12 lg:col-span-2"
                                initial={{ scale: 0.9, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                viewport={{ once: true }}
                            >
                                <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                                <Shield className="float-right mb-4 ml-6 h-16 w-16 text-white/20" />
                                <h2 className="mb-6 font-heading text-4xl font-black text-white uppercase italic">
                                    The Safety Cell
                                </h2>
                                <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
                                    The interior is a minimalist,{' '}
                                    <span className="text-white">
                                        FIA-homologated fortress
                                    </span>
                                    . Surrounded by a complex T45 steel roll
                                    cage, Dave sits in a custom-molded
                                    carbon-fiber seat. Every switch is
                                    positioned for millisecond access.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    {[
                                        'T45 Roll Cage',
                                        'Carbon Seat',
                                        'FIA Approved',
                                        '5-Point Harness',
                                    ].map((item) => (
                                        <span
                                            key={item}
                                            className="border border-white/10 bg-white/5 px-4 py-2 text-sm tracking-wider text-white/70 uppercase"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Towing Eye Detail */}
                            <motion.div
                                className="relative flex flex-col justify-center overflow-hidden border border-white/10 bg-secondary/20 p-8"
                                initial={{ y: 50, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                            >
                                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border-4 border-white/30">
                                    <div className="h-8 w-8 rounded-full border-2 border-primary bg-black" />
                                </div>
                                <h3 className="mb-3 text-center font-heading text-xl font-bold text-white uppercase">
                                    Safety Wire Towing Eyes
                                </h3>
                                <p className="text-center text-sm text-muted-foreground">
                                    <strong className="text-white">
                                        6mm diameter steel wire rope
                                    </strong>{' '}
                                    towing eyes — a mandatory safety
                                    requirement. Professional down to the last
                                    cable.
                                </p>
                                <span className="mt-4 text-center text-xs tracking-widest text-white/30 uppercase">
                                    BTRC Regulation Compliant
                                </span>
                            </motion.div>
                        </div>

                        {/* Father & Son Heritage Section */}
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            className="mb-32"
                        >
                            <div className="mb-16 text-center">
                                <div className="mb-6 inline-flex items-center gap-3">
                                    <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary" />
                                    <span className="font-heading text-sm tracking-[0.3em] text-primary uppercase">
                                        Mechanical Heritage
                                    </span>
                                    <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary" />
                                </div>
                                <h2 className="mb-4 font-heading text-5xl font-black text-white uppercase italic md:text-6xl">
                                    The{' '}
                                    <span className="text-primary">
                                        Jenkins Legacy
                                    </span>
                                </h2>
                                <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
                                    This isn't a team that hired engineers —
                                    this is a family that <em>became</em> the
                                    engineers.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                                {/* Tony Jenkins - 1984 */}
                                <motion.div
                                    initial={{ y: 30, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    viewport={{ once: true }}
                                    className="relative border border-white/10 bg-gradient-to-b from-secondary/30 to-transparent p-8"
                                >
                                    <div className="absolute -top-4 left-8 bg-primary px-4 py-1 font-heading text-sm font-bold text-black">
                                        1984
                                    </div>
                                    <History className="mb-6 h-10 w-10 text-primary/50" />
                                    <h3 className="mb-3 font-heading text-2xl font-bold text-white uppercase">
                                        The Founding Father
                                    </h3>
                                    <p className="text-sm leading-relaxed text-muted-foreground">
                                        <strong className="text-white">
                                            Tony Jenkins
                                        </strong>{' '}
                                        was on the grid for the very first
                                        British Truck Racing meeting at
                                        Donington Park in 1984. One of the
                                        founding fathers of the sport.
                                    </p>
                                </motion.div>

                                {/* Dave's First Win - 1997 */}
                                <motion.div
                                    initial={{ y: 30, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 }}
                                    className="relative border border-white/10 bg-gradient-to-b from-secondary/30 to-transparent p-8"
                                >
                                    <div className="absolute -top-4 left-8 bg-primary px-4 py-1 font-heading text-sm font-bold text-black">
                                        1997
                                    </div>
                                    <Wrench className="mb-6 h-10 w-10 text-primary/50" />
                                    <h3 className="mb-3 font-heading text-2xl font-bold text-white uppercase">
                                        The Apprentice Rises
                                    </h3>
                                    <p className="text-sm leading-relaxed text-muted-foreground">
                                        Dave truly started at the bottom. His
                                        first "win" wasn't a race — it was the
                                        successful{' '}
                                        <strong className="text-white">
                                            restoration of one of Tony's old
                                            trucks
                                        </strong>
                                        . Learning by doing.
                                    </p>
                                </motion.div>

                                {/* Today */}
                                <motion.div
                                    initial={{ y: 30, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 }}
                                    className="relative border border-primary/30 bg-gradient-to-b from-primary/20 to-transparent p-8"
                                >
                                    <div className="absolute -top-4 left-8 bg-primary px-4 py-1 font-heading text-sm font-bold text-black">
                                        Today
                                    </div>
                                    <Medal className="mb-6 h-10 w-10 text-primary" />
                                    <h3 className="mb-3 font-heading text-2xl font-bold text-white uppercase">
                                        Driver & Engineer
                                    </h3>
                                    <p className="text-sm leading-relaxed text-muted-foreground">
                                        The "Jenkins way" is building the truck
                                        yourself. Dave is both driver and lead
                                        engineer — maintaining the #69 MAN TGX
                                        in his{' '}
                                        <strong className="text-white">
                                            Stone-based workshop
                                        </strong>
                                        .
                                    </p>
                                </motion.div>
                            </div>

                            <motion.div
                                initial={{ y: 30, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                className="mt-12 text-center"
                            >
                                <p className="mx-auto max-w-2xl border-t border-white/10 pt-8 text-sm text-white/60 italic">
                                    "We understand the hardware better than
                                    anyone else on the grid, because we build it
                                    with our own hands."
                                </p>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </LandingLayout>
    );
}
