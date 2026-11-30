import type { PageProps } from '@inertiajs/core';
import { Link, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    Award,
    Calendar,
    ChevronDown,
    ChevronRight,
    Flag,
    Flame,
    Globe,
    MapPin,
    Target,
    Timer,
    Users,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { StandingsTableBlock } from '@/components/motorsport/StandingsTableBlock';
import { Button } from '@/components/ui/button';
import LandingLayout from '@/layouts/LandingLayout';
import { motorsportLucideIcon } from '@/lib/motorsport-icons';
import { cn } from '@/lib/utils';
import type {
    RoundResultsRoundPayload,
    SeasonPageSeason,
    SeasonRaceRow,
    SeasonStandingTablePayload,
} from '@/types/motorsport';

type Season2026Props = PageProps & {
    season: SeasonPageSeason;
    races: SeasonRaceRow[];
    standingTable: SeasonStandingTablePayload;
    roundResults: RoundResultsRoundPayload[];
    meta?: {
        title?: string;
        description?: string;
        image?: string;
    };
};

interface Race extends SeasonRaceRow {
    dateObj: Date;
}

export default function Season2026() {
    const {
        season,
        races: raceRows,
        standingTable,
        roundResults,
        meta: pageMeta,
    } = usePage<Season2026Props>().props;

    const races: Race[] = useMemo(
        () => raceRows.map((r) => ({ ...r, dateObj: new Date(r.startsAt) })),
        [raceRows],
    );

    const roundsWithData = useMemo(
        () => roundResults.filter((r) => r.results.length > 0),
        [roundResults],
    );

    const [openRoundEvent, setOpenRoundEvent] = useState<string | null>(
        () => roundResults.find((r) => r.results.length > 0)?.event ?? null,
    );

    const seasonObjectives = useMemo(() => {
        const raw = season.objectives ?? [];
        return raw.map((o) => ({
            icon: motorsportLucideIcon(o.icon),
            title: o.title,
            description: o.description,
        }));
    }, [season.objectives]);

    const banner = season.previousSeasonBanner;
    const resultBanner = season.resultBanner;
    const hero = season.hero;
    const showChampionRecap = season.showChampionRecap ?? season.year === 2026;
    const seasonComplete = standingTable.standingStatus === 'final';
    const [countdown, setCountdown] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });
    const [nextRace, setNextRace] = useState<Race | null>(null);
    const showResultBanner = Boolean(resultBanner && seasonComplete);
    const displayNextRace = showResultBanner ? null : nextRace;

    useEffect(() => {
        if (seasonComplete) {
            return;
        }

        const findNextRace = (): Race | null => {
            const now = new Date();
            for (const race of races) {
                if (race.dateObj > now) {
                    return race;
                }
            }
            return null;
        };

        const updateCountdown = () => {
            const next = findNextRace();
            setNextRace(next);

            if (next) {
                const now = new Date().getTime();
                const target = next.dateObj.getTime();
                const diff = Math.max(0, target - now);

                const days = Math.floor(diff / (1000 * 60 * 60 * 24));
                const hours = Math.floor(
                    (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
                );
                const minutes = Math.floor(
                    (diff % (1000 * 60 * 60)) / (1000 * 60),
                );
                const seconds = Math.floor((diff % (1000 * 60)) / 1000);

                setCountdown({ days, hours, minutes, seconds });
            }
        };

        const interval = setInterval(updateCountdown, 1000);
        const immediate = setTimeout(updateCountdown, 0);
        return () => {
            clearInterval(interval);
            clearTimeout(immediate);
        };
    }, [races, seasonComplete]);

    const seasonSchema = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: `${season.year} British Truck Racing Championship Season`,
        description: `The ${season.year} race calendar for Jenkins Motorsports.`,
        itemListElement: races.map((race, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: `${race.venue} - ${race.title}`,
        })),
    };

    return (
        <LandingLayout
            title={
                pageMeta?.title ??
                `${season.year} Season | The Pursuit of the #1 Plate`
            }
            description={
                pageMeta?.description ??
                `Follow Jenkins Motorsports' ${season.year} British Truck Racing Championship campaign — calendar, standings, and round results.`
            }
            image={
                pageMeta?.image ??
                '/images/dave_truck_on_racing_tracks_as_first.jpg'
            }
            schema={seasonSchema}
        >
            <div className="min-h-screen bg-black">
                {/* Hero Section */}
                <div className="relative overflow-hidden pt-32 pb-24">
                    {/* Background image with overlay */}
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-30"
                        style={{
                            backgroundImage:
                                'url("/images/dave_truck_on_racing_tracks_as_first.jpg")',
                        }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />

                    <div className="relative z-10 container mx-auto px-4 md:px-6">
                        <motion.div
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.6 }}
                            className="mb-12 text-center"
                        >
                            <div className="mb-6 inline-flex items-center gap-3">
                                <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary" />
                                <span className="flex items-center gap-2 font-heading text-sm tracking-[0.3em] text-primary uppercase">
                                    <Flag className="h-4 w-4" />
                                    {season.year} BTRC Campaign
                                </span>
                                <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary" />
                            </div>

                            <h1 className="mb-4 font-heading text-5xl leading-tight font-black text-white uppercase italic md:text-7xl lg:text-8xl">
                                {hero?.headline_primary ??
                                    '7 Rounds. 34 Races.'}
                                <br />
                                <span className="text-primary">
                                    {hero?.headline_accent ??
                                        'No Margin for Error.'}
                                </span>
                            </h1>

                            <p className="mx-auto max-w-3xl text-xl text-muted-foreground md:text-2xl">
                                {hero?.intro ?? (
                                    <>
                                        Following a podium-clinching{' '}
                                        <span className="font-semibold text-white">
                                            3rd place finish in 2025
                                        </span>
                                        , Jenkins Motorsports enters{' '}
                                        {season.year} to battle the fastest grid
                                        in BTRC history.
                                    </>
                                )}
                            </p>
                        </motion.div>

                        {/* Season result or next-race countdown */}
                        {showResultBanner && resultBanner ? (
                            <motion.div
                                initial={{ y: 30, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.3, duration: 0.6 }}
                                className="mx-auto max-w-4xl"
                            >
                                <div className="border border-primary/40 bg-gradient-to-r from-primary/20 via-secondary/30 to-secondary/50 p-6 md:p-8">
                                    <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                                        <div className="text-center md:text-left">
                                            <div className="mb-2 flex items-center justify-center gap-2 text-primary md:justify-start">
                                                <Award className="h-5 w-5" />
                                                <span className="font-heading text-sm tracking-widest uppercase">
                                                    {resultBanner.eyebrow}
                                                </span>
                                            </div>
                                            <h3 className="font-heading text-2xl font-bold text-white uppercase italic md:text-3xl">
                                                {resultBanner.title}
                                            </h3>
                                            <p className="mt-2 max-w-2xl text-muted-foreground">
                                                {resultBanner.body}
                                            </p>
                                            {resultBanner.next_up && (
                                                <p className="mt-3 text-sm text-white/70">
                                                    {resultBanner.next_up}
                                                </p>
                                            )}
                                        </div>
                                        {resultBanner.link && (
                                            <Button
                                                className="bg-primary px-6 py-6 font-heading font-bold text-black uppercase hover:bg-white"
                                                asChild
                                            >
                                                <Link href={resultBanner.link}>
                                                    {resultBanner.link_label ??
                                                        'Read the story'}
                                                    <ChevronRight className="ml-2 h-5 w-5" />
                                                </Link>
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            displayNextRace && (
                                <motion.div
                                    initial={{ y: 30, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.3, duration: 0.6 }}
                                    className="mx-auto max-w-4xl"
                                >
                                    <div className="border border-white/10 bg-gradient-to-r from-secondary/50 via-secondary/30 to-secondary/50 p-6 md:p-8">
                                        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                                            <div className="text-center md:text-left">
                                                <div className="mb-2 flex items-center justify-center gap-2 text-primary md:justify-start">
                                                    <Timer className="h-5 w-5" />
                                                    <span className="font-heading text-sm tracking-widest uppercase">
                                                        Next Race
                                                    </span>
                                                </div>
                                                <h3 className="font-heading text-2xl font-bold text-white uppercase italic md:text-3xl">
                                                    {displayNextRace.title}
                                                </h3>
                                                <p className="mt-1 flex items-center justify-center gap-2 text-muted-foreground md:justify-start">
                                                    <MapPin className="h-4 w-4" />
                                                    {displayNextRace.venue}
                                                </p>
                                            </div>

                                            <div className="flex gap-4 md:gap-6">
                                                {[
                                                    {
                                                        value: countdown.days,
                                                        label: 'Days',
                                                    },
                                                    {
                                                        value: countdown.hours,
                                                        label: 'Hrs',
                                                    },
                                                    {
                                                        value: countdown.minutes,
                                                        label: 'Min',
                                                    },
                                                    {
                                                        value: countdown.seconds,
                                                        label: 'Sec',
                                                    },
                                                ].map((unit) => (
                                                    <div
                                                        key={unit.label}
                                                        className="text-center"
                                                    >
                                                        <div className="mb-2 flex h-16 w-16 items-center justify-center border border-primary/50 bg-black md:h-20 md:w-20">
                                                            <span className="font-heading text-3xl font-bold text-white md:text-4xl">
                                                                {String(
                                                                    unit.value,
                                                                ).padStart(
                                                                    2,
                                                                    '0',
                                                                )}
                                                            </span>
                                                        </div>
                                                        <span className="text-xs tracking-widest text-muted-foreground uppercase">
                                                            {unit.label}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        {season.countdownNote && (
                                            <p className="mt-4 text-center text-sm text-white/60 md:text-left">
                                                {season.countdownNote}
                                            </p>
                                        )}
                                    </div>
                                </motion.div>
                            )
                        )}
                    </div>
                </div>

                {/* Main Content */}
                <div className="relative z-10 bg-background">
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black to-transparent" />

                    <div className="container mx-auto px-4 py-24 md:px-6">
                        {/* 2025 Result Banner */}
                        <motion.div
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            className="mb-24"
                        >
                            <div className="flex flex-col items-center gap-6 border-l-4 border-amber-500 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent p-6 md:flex-row md:p-8">
                                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-amber-500/20">
                                    <Award className="h-10 w-10 text-amber-500" />
                                </div>
                                <div className="text-center md:text-left">
                                    <span className="font-heading text-sm tracking-widest text-amber-500 uppercase">
                                        {banner?.eyebrow ??
                                            '2025 Season Result'}
                                    </span>
                                    <h3 className="mt-1 font-heading text-3xl font-bold text-white uppercase italic md:text-4xl">
                                        {banner?.title ??
                                            '3rd Place Overall — 413 Points'}
                                    </h3>
                                    <p className="mt-2 text-muted-foreground">
                                        {banner?.body ??
                                            'A hard-fought campaign with consistent podium finishes. Now, the singular objective: reclaiming the Division 1 Title.'}
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Race Calendar */}
                        <motion.div
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            className="mb-24"
                        >
                            <div className="mb-12 text-center">
                                <div className="mb-4 inline-flex items-center gap-3">
                                    <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary" />
                                    <span className="font-heading text-sm tracking-[0.3em] text-primary uppercase">
                                        Official Schedule
                                    </span>
                                    <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary" />
                                </div>
                                <h2 className="font-heading text-4xl font-black text-white uppercase italic md:text-5xl">
                                    {season.year} Race{' '}
                                    <span className="text-primary">
                                        Calendar
                                    </span>
                                </h2>
                            </div>

                            <div className="space-y-4">
                                {races.map((race, index) => (
                                    <motion.div
                                        key={race.event}
                                        initial={{ x: -30, opacity: 0 }}
                                        whileInView={{ x: 0, opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className={`group relative overflow-hidden border border-white/10 bg-gradient-to-r from-secondary/40 to-secondary/20 transition-all duration-300 hover:border-primary/50 ${race.isInternational ? 'ring-1 ring-amber-500/30' : ''}`}
                                    >
                                        {/* Hover glow effect */}
                                        <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                                        <div className="relative p-6 md:p-8">
                                            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                                                {/* Event Number */}
                                                <div className="lg:col-span-1">
                                                    <div className="flex h-16 w-16 items-center justify-center border border-primary/30 bg-primary/10 transition-colors group-hover:bg-primary/20">
                                                        <span className="font-heading text-2xl font-bold text-primary">
                                                            {race.event}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Title and Venue */}
                                                <div className="lg:col-span-4">
                                                    <div className="mb-1 flex items-center gap-2">
                                                        {race.isInternational && (
                                                            <Globe className="h-4 w-4 text-amber-500" />
                                                        )}
                                                        {race.highlight && (
                                                            <span className="bg-primary/10 px-2 py-0.5 text-xs tracking-widest text-primary uppercase">
                                                                {race.highlight}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <h3 className="font-heading text-2xl font-bold text-white uppercase italic transition-colors group-hover:text-primary">
                                                        {race.title}
                                                    </h3>
                                                    <p className="mt-1 flex items-center gap-2 text-muted-foreground">
                                                        <MapPin className="h-4 w-4 text-primary/70" />
                                                        {race.venue}
                                                        {race.isInternational && (
                                                            <span className="text-sm text-amber-500">
                                                                ({race.country})
                                                            </span>
                                                        )}
                                                    </p>
                                                </div>

                                                {/* Date */}
                                                <div className="lg:col-span-2">
                                                    <div className="flex items-center gap-2 text-white">
                                                        <Calendar className="h-5 w-5 text-primary/70" />
                                                        <span className="font-heading font-bold uppercase">
                                                            {race.date}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Rounds */}
                                                <div className="lg:col-span-2">
                                                    <div className="flex items-center gap-2 text-muted-foreground">
                                                        <Flag className="h-4 w-4 text-primary/70" />
                                                        <span className="text-sm">
                                                            Rounds {race.rounds}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Description */}
                                                <div className="lg:col-span-3">
                                                    <p className="text-sm leading-relaxed text-muted-foreground">
                                                        {race.description}
                                                    </p>
                                                    {race.link &&
                                                        (race.link.startsWith(
                                                            'http',
                                                        ) ? (
                                                            <a
                                                                href={race.link}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="mt-3 inline-flex items-center gap-1 text-xs font-bold tracking-widest text-destructive uppercase transition-colors hover:text-white"
                                                            >
                                                                Tickets{' '}
                                                                <ChevronRight className="h-3 w-3" />
                                                            </a>
                                                        ) : (
                                                            <Link
                                                                href={race.link}
                                                                className="mt-3 inline-flex items-center gap-1 text-xs font-bold tracking-widest text-destructive uppercase transition-colors hover:text-white"
                                                            >
                                                                View feature{' '}
                                                                <ChevronRight className="h-3 w-3" />
                                                            </Link>
                                                        ))}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Bottom accent line */}
                                        <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-primary to-destructive transition-all duration-500 group-hover:w-full" />
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Published championship totals */}
                        <motion.div
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            className="mb-24"
                        >
                            {standingTable.standings.length === 0 ? (
                                <div className="border border-white/10 p-8">
                                    <h2 className="font-heading text-3xl font-black text-white uppercase italic">
                                        Standings open with round one
                                    </h2>
                                    <p className="mt-3 max-w-2xl text-muted-foreground">
                                        No 2027 championship table is published
                                        yet. The 2026 final table stays on the
                                        archive.
                                    </p>
                                    <Link
                                        href="/season/2026-btrc"
                                        className="mt-4 inline-flex items-center gap-1 text-sm font-bold tracking-widest text-primary uppercase hover:text-white"
                                    >
                                        2026 archive{' '}
                                        <ChevronRight className="h-4 w-4" />
                                    </Link>
                                </div>
                            ) : (
                                <StandingsTableBlock
                                    eyebrow="Championship"
                                    title={`${season.year} ${standingTable.divisionLabel}`}
                                    rows={standingTable.standings}
                                    standingStatus={
                                        standingTable.standingStatus
                                    }
                                />
                            )}
                        </motion.div>

                        {/* Round-by-round (per event, Division 1) */}
                        {roundsWithData.length > 0 && (
                            <motion.div
                                initial={{ y: 30, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                className="mb-24"
                            >
                                <div className="mb-12 text-center">
                                    <span className="mb-2 block font-heading text-sm tracking-[0.3em] text-primary uppercase">
                                        Results
                                    </span>
                                    <h2 className="font-heading text-4xl font-black text-white uppercase italic md:text-5xl">
                                        Round-by-round{' '}
                                        <span className="text-primary">
                                            scores
                                        </span>
                                    </h2>
                                    <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">
                                        Weekend points from each championship
                                        round (editor-maintained). Championship
                                        totals above remain the published
                                        summary.
                                    </p>
                                </div>

                                <div className="space-y-3">
                                    {roundsWithData.map((round) => {
                                        const expanded =
                                            openRoundEvent === round.event;

                                        return (
                                            <div
                                                key={round.event}
                                                className="overflow-hidden border border-white/10 bg-secondary/20"
                                            >
                                                <button
                                                    type="button"
                                                    className="flex w-full items-center gap-4 px-4 py-4 text-left transition-colors hover:bg-white/5 md:px-6"
                                                    onClick={() =>
                                                        setOpenRoundEvent(
                                                            expanded
                                                                ? null
                                                                : round.event,
                                                        )
                                                    }
                                                >
                                                    <span className="font-heading text-xl font-black text-primary">
                                                        {round.event}
                                                    </span>
                                                    <span className="flex-1 font-heading text-lg font-bold text-white uppercase italic">
                                                        {round.title}
                                                    </span>
                                                    <span className="hidden text-sm text-muted-foreground md:inline">
                                                        {round.dateDisplay} ·{' '}
                                                        {round.venue}
                                                    </span>
                                                    <ChevronDown
                                                        className={cn(
                                                            'h-5 w-5 shrink-0 text-muted-foreground transition-transform',
                                                            expanded &&
                                                                'rotate-180',
                                                        )}
                                                    />
                                                </button>
                                                {expanded && (
                                                    <div className="border-t border-white/10 px-2 pt-2 pb-4 md:px-4">
                                                        <div className="overflow-x-auto">
                                                            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                                                                <thead className="bg-white/5 text-xs text-muted-foreground uppercase">
                                                                    <tr>
                                                                        <th className="p-3">
                                                                            Pos
                                                                        </th>
                                                                        <th className="p-3">
                                                                            Driver
                                                                        </th>
                                                                        <th className="hidden p-3 md:table-cell">
                                                                            Truck
                                                                        </th>
                                                                        <th className="p-3 text-right">
                                                                            Pts
                                                                        </th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {round.results.map(
                                                                        (
                                                                            row,
                                                                            idx,
                                                                        ) => (
                                                                            <tr
                                                                                key={`${round.event}-${row.driverName}-${idx}`}
                                                                                className={cn(
                                                                                    'border-t border-white/10',
                                                                                    row.isJenkins &&
                                                                                        'bg-primary/15',
                                                                                )}
                                                                            >
                                                                                <td className="p-3 font-mono text-white/80">
                                                                                    {row.position ??
                                                                                        '—'}
                                                                                </td>
                                                                                <td className="p-3 font-semibold text-white">
                                                                                    <span className="flex items-center gap-2">
                                                                                        {row.profileImage ? (
                                                                                            <img
                                                                                                src={
                                                                                                    row.profileImage
                                                                                                }
                                                                                                alt={
                                                                                                    row.driverName
                                                                                                }
                                                                                                className="h-8 w-8 shrink-0 rounded-full border border-white/15 object-cover"
                                                                                            />
                                                                                        ) : null}
                                                                                        <span>
                                                                                            {
                                                                                                row.driverName
                                                                                            }
                                                                                            {row.isJenkins && (
                                                                                                <span className="ml-2 bg-primary/40 px-1.5 py-0.5 text-xs text-white">
                                                                                                    #
                                                                                                    {row.racingNumber ??
                                                                                                        '69'}
                                                                                                </span>
                                                                                            )}
                                                                                        </span>
                                                                                    </span>
                                                                                </td>
                                                                                <td className="hidden p-3 text-muted-foreground md:table-cell">
                                                                                    {
                                                                                        row.truck
                                                                                    }
                                                                                </td>
                                                                                <td className="p-3 text-right font-heading text-base font-black text-primary">
                                                                                    {
                                                                                        row.points
                                                                                    }
                                                                                    {row.status &&
                                                                                        row.status !==
                                                                                            'finished' && (
                                                                                            <span className="ml-2 text-xs font-normal text-amber-500 uppercase">
                                                                                                {
                                                                                                    row.status
                                                                                                }
                                                                                            </span>
                                                                                        )}
                                                                                </td>
                                                                            </tr>
                                                                        ),
                                                                    )}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </motion.div>
                        )}

                        {showChampionRecap && (
                            <>
                                {/* Key Battlegrounds */}
                                <motion.div
                                    initial={{ y: 30, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    viewport={{ once: true }}
                                    className="mb-24"
                                >
                                    <div className="mb-12 text-center">
                                        <h2 className="font-heading text-4xl font-black text-white uppercase italic md:text-5xl">
                                            Key{' '}
                                            <span className="text-destructive">
                                                Battlegrounds
                                            </span>
                                        </h2>
                                    </div>

                                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                                        {/* Brands Hatch */}
                                        <motion.div
                                            initial={{ y: 30, opacity: 0 }}
                                            whileInView={{ y: 0, opacity: 1 }}
                                            viewport={{ once: true }}
                                            className="group relative overflow-hidden border border-white/10 bg-gradient-to-b from-secondary/30 to-transparent p-8 transition-colors hover:border-primary/50"
                                        >
                                            <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-primary to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                                            <span className="font-heading text-sm tracking-widest text-primary uppercase">
                                                Opener & Finale
                                            </span>
                                            <h3 className="mt-2 mb-4 font-heading text-2xl font-bold text-white uppercase italic">
                                                Brands Hatch
                                            </h3>
                                            <p className="mb-4 text-sm text-muted-foreground">
                                                The season began at Brands Hatch
                                                Indy in April and ended there on
                                                1 November. The #69 left Kent as
                                                British Champion, with two races
                                                to spare.
                                            </p>
                                            <div className="flex items-center gap-2 text-xs text-white/50">
                                                <Flame className="h-4 w-4 text-primary" />
                                                <span>
                                                    Title sealed at Trucks and
                                                    Fireworks
                                                </span>
                                            </div>
                                        </motion.div>

                                        {/* Donington */}
                                        <motion.div
                                            initial={{ y: 30, opacity: 0 }}
                                            whileInView={{ y: 0, opacity: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.1 }}
                                            className="group relative overflow-hidden border border-white/10 bg-gradient-to-b from-secondary/30 to-transparent p-8 transition-colors hover:border-amber-500/50"
                                        >
                                            <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-amber-500 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                                            <span className="font-heading text-sm tracking-widest text-amber-500 uppercase">
                                                Round 05
                                            </span>
                                            <h3 className="mt-2 mb-4 font-heading text-2xl font-bold text-white uppercase italic">
                                                Donington Park
                                            </h3>
                                            <p className="mb-4 text-sm text-muted-foreground">
                                                Convoy in the Park, the flagship
                                                summer meeting. A crowd figure
                                                for the whole event is not
                                                published on this page.
                                            </p>
                                            <div className="flex items-center gap-2 text-xs text-white/50">
                                                <Users className="h-4 w-4 text-amber-500" />
                                                <span>
                                                    Elite networking in VIP
                                                    paddock
                                                </span>
                                            </div>
                                        </motion.div>

                                        {/* Le Mans */}
                                        <motion.div
                                            initial={{ y: 30, opacity: 0 }}
                                            whileInView={{ y: 0, opacity: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.2 }}
                                            className="group relative overflow-hidden border border-white/10 bg-gradient-to-b from-secondary/30 to-transparent p-8 transition-colors hover:border-destructive/50"
                                        >
                                            <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-destructive to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                                            <span className="font-heading text-sm tracking-widest text-destructive uppercase">
                                                Round 06
                                            </span>
                                            <h3 className="mt-2 mb-4 font-heading text-2xl font-bold text-white uppercase italic">
                                                Le Mans, France
                                            </h3>
                                            <p className="mb-4 text-sm text-muted-foreground">
                                                A points-paying championship
                                                round, not an exhibition. Four
                                                races at the Circuit Bugatti, a
                                                brace of podiums for Jenkins,
                                                and the Team of the Weekend
                                                award after an overnight repair.
                                                The #69 left France leading the
                                                title fight.
                                            </p>
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2 text-xs text-white/50">
                                                    <Globe className="h-4 w-4 text-destructive" />
                                                    <span>
                                                        Points-paying French
                                                        round
                                                    </span>
                                                </div>
                                                <Link
                                                    href="/le-mans"
                                                    className="flex items-center gap-1 text-xs tracking-widest text-destructive uppercase transition-colors hover:text-white"
                                                >
                                                    Explore{' '}
                                                    <ChevronRight className="h-3 w-3" />
                                                </Link>
                                            </div>
                                        </motion.div>
                                    </div>
                                </motion.div>

                                {/* Balance of Performance */}
                                <motion.div
                                    initial={{ y: 30, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    viewport={{ once: true }}
                                    className="mb-24"
                                >
                                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
                                        <div>
                                            <div className="mb-4 inline-flex items-center gap-2">
                                                <Target className="h-5 w-5 text-amber-500" />
                                                <span className="font-heading text-sm tracking-widest text-amber-500 uppercase">
                                                    {season.year} Regulations
                                                </span>
                                            </div>
                                            <h2 className="mb-6 font-heading text-4xl font-black text-white uppercase italic md:text-5xl">
                                                Balance of{' '}
                                                <span className="text-amber-500">
                                                    Performance
                                                </span>
                                            </h2>
                                            <p className="mb-6 text-lg text-muted-foreground">
                                                In {season.year}, BoP air
                                                restrictors were the price of
                                                finishing 3rd in 2025 with{' '}
                                                <span className="font-semibold text-white">
                                                    413 points
                                                </span>
                                                . The restrictor was the price
                                                of 2025&apos;s podium. The #69
                                                won the 2026 title anyway.
                                            </p>
                                            <div className="space-y-4">
                                                <div className="border-l-4 border-amber-500 bg-secondary/30 p-4">
                                                    <strong className="mb-1 block text-white">
                                                        The "Handicap" of
                                                        Success
                                                    </strong>
                                                    <p className="text-sm text-muted-foreground">
                                                        Top-tier finishers face
                                                        strict air restrictor
                                                        mandates to maintain
                                                        parity across the
                                                        20-truck grid.
                                                    </p>
                                                </div>
                                                <div className="border-l-4 border-primary bg-secondary/30 p-4">
                                                    <strong className="mb-1 block text-white">
                                                        The Strategy
                                                    </strong>
                                                    <p className="text-sm text-muted-foreground">
                                                        Maximizing low-end
                                                        torque to overcome
                                                        top-end air limitations,
                                                        ensuring the MAN TGX
                                                        remains the most
                                                        explosive machine off
                                                        the line.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="relative">
                                            <div className="border border-amber-500/30 bg-gradient-to-br from-amber-500/10 to-transparent p-8 text-center">
                                                <div className="mx-auto mb-6 flex inline-block h-40 w-40 items-center justify-center rounded-full border-4 border-dashed border-white/30 p-6">
                                                    <div className="flex h-full w-full items-center justify-center rounded-full border-[12px] border-amber-500 bg-black">
                                                        <span className="font-heading text-2xl text-white">
                                                            67mm
                                                        </span>
                                                    </div>
                                                </div>
                                                <h3 className="mb-2 font-heading text-xl font-bold text-white uppercase">
                                                    Air Restrictor
                                                </h3>
                                                <p className="text-sm text-muted-foreground">
                                                    The price of podium finishes
                                                    — a physical restriction on
                                                    the turbocharger inlet.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </>
                        )}

                        {/* Season Objectives */}
                        <motion.div
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            className="mb-24"
                        >
                            <div className="mb-12 text-center">
                                <h2 className="font-heading text-4xl font-black text-white uppercase italic md:text-5xl">
                                    The{' '}
                                    <span className="text-primary">
                                        "Jenkins Way"
                                    </span>
                                </h2>
                                <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                                    Three core objectives driving every decision
                                    in the {season.year} campaign.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                                {seasonObjectives.map((objective, index) => (
                                    <motion.div
                                        key={objective.title}
                                        initial={{ y: 30, opacity: 0 }}
                                        whileInView={{ y: 0, opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className="group border border-white/10 bg-gradient-to-b from-secondary/30 to-transparent p-8 text-center transition-colors hover:border-primary/50"
                                    >
                                        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20">
                                            <objective.icon className="h-8 w-8 text-primary" />
                                        </div>
                                        <h3 className="mb-3 font-heading text-xl font-bold text-white uppercase">
                                            {objective.title}
                                        </h3>
                                        <p className="text-sm text-muted-foreground">
                                            {objective.description}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* CTA Section */}
                        <motion.div
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            className="border border-primary/30 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent p-8 md:p-12"
                        >
                            <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
                                <div>
                                    <h3 className="mb-4 font-heading text-3xl font-bold text-white uppercase italic md:text-4xl">
                                        Follow the Journey
                                    </h3>
                                    <p className="max-w-xl text-muted-foreground">
                                        Get behind-the-scenes access with the
                                        "Paddock Pass" Blog. Race reports,
                                        technical breakdowns, and exclusive team
                                        content.
                                    </p>
                                </div>
                                <div className="flex gap-4">
                                    <Button
                                        className="bg-primary px-8 py-6 font-heading font-bold text-black uppercase transition-colors hover:bg-white"
                                        asChild
                                    >
                                        <Link href="/blog">
                                            Read the Blog
                                            <ChevronRight className="ml-2 h-5 w-5" />
                                        </Link>
                                    </Button>
                                    <Button
                                        variant="outline"
                                        className="border-white/30 px-8 py-6 font-heading font-bold text-white uppercase transition-colors hover:bg-white hover:text-black"
                                        asChild
                                    >
                                        <Link href="/partners">
                                            Partner With Us
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </LandingLayout>
    );
}
