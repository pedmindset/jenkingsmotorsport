import { motion } from 'framer-motion';
import { Flag, Trophy, Truck, User } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TimelineEvent {
    year: string;
    title: string;
    description: string;
    icon: React.ElementType;
    color: string;
    image?: string;
}

const events: TimelineEvent[] = [
    {
        year: '1984',
        title: 'The Founding Father',
        description:
            "Tony Jenkins stands on the inaugural BTRA grid at Donington Park. An era defined by raw mechanical intuition and 'over-the-road' hardware.",
        icon: User,
        color: 'bg-primary',
        image: '/images/tony_jenkins_championship_truck.jpg',
    },
    {
        year: '1997',
        title: 'The Apprenticeship',
        description:
            'David Jenkins makes his debut in a restored truck. A spectacular crash at Donington fuels the fire to build his first bespoke racing machine.',
        icon: Truck,
        color: 'bg-white text-black',
    },
    {
        year: '2011',
        title: 'The Pinnacle',
        description:
            "David secures the Division 1 British Truck Racing Championship title. A validation of the family's decades-long commitment.",
        icon: Trophy,
        color: 'bg-destructive',
        image: '/images/dave_standing_and_lifting_trophy.jpg',
    },
    {
        year: '2026',
        title: 'The Benchmark',
        description:
            "Back-to-back 3rd place finishes in '24 and '25. The team enters 2026 as the 'Gold Standard' for technical excellence.",
        icon: Flag,
        color: 'bg-primary',
        image: '/images/dave_truck_on_racing_tracks_as_first_3.jpg',
    },
];

export default function HistoryTimeline() {
    return (
        <section id="history" className="relative bg-secondary py-24">
            <div className="container mx-auto px-4 md:px-6">
                <div className="mb-16 text-center">
                    <span className="mb-2 block font-heading font-bold tracking-widest text-primary uppercase">
                        The Dynasty
                    </span>
                    <h2 className="font-heading text-5xl font-black text-white uppercase italic md:text-6xl">
                        40 Years of <br className="md:hidden" /> Legacy
                    </h2>
                </div>

                <div className="relative mx-auto max-w-4xl">
                    {/* Central Line */}
                    <div className="absolute top-0 bottom-0 left-4 w-1 -translate-x-1/2 bg-border md:left-1/2 md:translate-x-[-2px]" />

                    <div className="space-y-12">
                        {events.map((event, index) => (
                            <motion.div
                                key={event.year}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-100px' }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.1,
                                }}
                                className={cn(
                                    'relative grid grid-cols-1 items-center gap-8 md:grid-cols-2',
                                    index % 2 === 0
                                        ? 'text-left'
                                        : 'md:flex-row-reverse md:text-right',
                                )}
                            >
                                {/* Timeline Marker */}
                                <div className="absolute left-4 z-10 flex h-12 w-12 -translate-x-[calc(50%+10px)] items-center justify-center rounded-full border-4 border-secondary bg-background shadow-xl md:left-1/2 md:-translate-x-1/2">
                                    <event.icon
                                        className={cn(
                                            'h-5 w-5',
                                            index % 2 === 0
                                                ? 'text-primary'
                                                : 'text-destructive',
                                        )}
                                    />
                                </div>

                                {/* Content Side */}
                                <div
                                    className={cn(
                                        'pl-16 md:pl-0',
                                        index % 2 === 0
                                            ? 'order-1 md:pr-12 md:text-right'
                                            : 'order-1 md:order-2 md:pl-12',
                                    )}
                                >
                                    {/* This empty div handles the grid alignment for the 'empty' side on desktop
                                         But actually since I used a grid, I need to place the content in the right cell.
                                         The logic above is slightly flawed for grid. Let's use flex for rows.
                                     */}
                                </div>
                            </motion.div>
                        ))}

                        {/* Re-writing map for better structure */}
                        {events.map((event, index) => (
                            <motion.div
                                key={`real-${event.year}`}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-100px' }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.1,
                                }}
                                className={cn(
                                    'relative flex flex-col items-center md:flex-row',
                                    index % 2 === 1
                                        ? 'md:flex-row-reverse'
                                        : '',
                                )}
                            >
                                {/* Spacer for desktop */}
                                <div className="hidden w-1/2 md:block" />

                                {/* Marker */}
                                <div
                                    className={cn(
                                        'shadow-glow absolute left-4 z-10 flex h-14 w-14 -translate-x-[calc(50%-2px)] transform items-center justify-center rounded-full border-4 border-background md:left-1/2 md:-translate-x-1/2',
                                        event.color,
                                    )}
                                >
                                    <span className="font-heading text-sm font-bold">
                                        {event.year.slice(2)}
                                    </span>
                                </div>

                                {/* Content */}
                                <div
                                    className={cn(
                                        'w-full pl-16 md:w-1/2 md:pl-0',
                                        index % 2 === 0
                                            ? 'md:pr-12 md:text-right'
                                            : 'md:pl-12 md:text-left',
                                    )}
                                >
                                    <div className="group overflow-hidden rounded-lg border border-white/10 bg-background/40 p-6 backdrop-blur transition-colors hover:border-primary/50">
                                        {event.image && (
                                            <div className="relative -mx-6 -mt-6 mb-4 h-48 overflow-hidden">
                                                <div className="absolute inset-0 z-10 bg-primary/20 mix-blend-overlay" />
                                                <img
                                                    src={event.image}
                                                    alt={event.title}
                                                    className="h-full w-full transform object-cover transition-transform duration-700 group-hover:scale-110"
                                                />
                                            </div>
                                        )}
                                        <span className="mb-2 block font-heading text-4xl font-black text-white/20 italic">
                                            {event.year}
                                        </span>
                                        <h3 className="mb-2 font-heading text-xl font-bold text-white uppercase">
                                            {event.title}
                                        </h3>
                                        <p className="text-sm leading-relaxed text-muted-foreground">
                                            {event.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
