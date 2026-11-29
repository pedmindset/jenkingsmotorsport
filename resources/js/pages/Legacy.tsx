import type { PageProps } from '@inertiajs/core';
import { usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { BadgeCheck, Hammer, Trophy } from 'lucide-react';
import LandingLayout from '@/layouts/LandingLayout';
import { motorsportLucideIcon } from '@/lib/motorsport-icons';
import type { LegacyContent, LegacyTimelineSection } from '@/types/motorsport';

const TimelineSection = ({
    year,
    title,
    subTitle,
    content,
    image,
    filterClass,
    themeColor,
    align = 'left',
}: {
    year: string;
    title: string;
    subTitle: string;
    content: React.ReactNode;
    image: string;
    filterClass: string;
    themeColor: string;
    align?: 'left' | 'right';
}) => {
    return (
        <div className="relative flex min-h-screen items-center overflow-hidden">
            {/* Background Image with Filter */}
            <div className="absolute inset-0 z-0">
                <div
                    className={`absolute inset-0 scale-105 bg-cover bg-center transition-transform duration-1000 ease-out ${filterClass}`}
                    style={{ backgroundImage: `url('${image}')` }}
                />
                <div className="absolute inset-0 z-10 bg-gradient-to-b from-black via-black/80 to-black" />
            </div>

            <div
                className={`relative z-20 container mx-auto flex px-4 md:px-6 ${align === 'right' ? 'justify-end' : 'justify-start'}`}
            >
                <motion.div
                    initial={{ opacity: 0, x: align === 'left' ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="max-w-2xl"
                >
                    <div
                        className={`mb-6 flex items-center gap-4 ${themeColor === 'jenkins-gold' ? 'text-yellow-500' : themeColor === 'primary' ? 'text-primary' : 'text-white'}`}
                    >
                        <span className="pointer-events-none absolute -top-12 -left-8 font-heading text-8xl font-black opacity-20 select-none md:-left-16">
                            {year}
                        </span>
                        <div className={`h-1 w-12 bg-current`} />
                        <span className="font-heading font-bold tracking-[0.3em] uppercase">
                            {year} Era
                        </span>
                    </div>

                    <h2 className="mb-6 font-heading text-5xl leading-none font-black text-white uppercase italic md:text-7xl">
                        {title}
                    </h2>

                    <h3
                        className="mb-8 border-l-4 py-2 pl-6 font-heading text-xl font-bold text-white/80 uppercase md:text-2xl"
                        style={{
                            borderColor:
                                themeColor === 'jenkins-gold'
                                    ? '#eab308'
                                    : themeColor === 'primary'
                                      ? 'var(--primary)'
                                      : 'white',
                        }}
                    >
                        {subTitle}
                    </h3>

                    <div className="space-y-6 font-sans text-lg leading-relaxed text-muted-foreground md:text-xl">
                        {content}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

function LegacySectionBody({ section }: { section: LegacyTimelineSection }) {
    const paragraphs = section.paragraphs ?? [];
    const listItems = section.listItems ?? [];

    return (
        <>
            {paragraphs.map((p) => (
                <p key={p}>{p}</p>
            ))}
            {listItems.length > 0 && (
                <ul className="mt-4 space-y-4 text-base text-white/80">
                    {listItems.map((item) => {
                        const Icon = motorsportLucideIcon(item.icon);

                        return (
                            <li key={item.content} className="flex gap-4">
                                <Icon className="h-6 w-6 shrink-0" />
                                <span>{item.content}</span>
                            </li>
                        );
                    })}
                </ul>
            )}
            {section.callout && (
                <div className="mt-6 border border-white/10 bg-white/5 p-6">
                    <h4 className="mb-2 flex items-center gap-2 font-bold text-white uppercase">
                        <Hammer className="h-5 w-5" /> {section.callout.title}
                    </h4>
                    <p className="text-sm">{section.callout.body}</p>
                </div>
            )}
            {section.badge && (
                <div className="mt-6 inline-flex items-center gap-4 rounded-none border border-yellow-500/50 bg-yellow-500/10 px-6 py-3 font-bold tracking-widest text-yellow-500 uppercase">
                    <Trophy className="h-6 w-6" />
                    {section.badge}
                </div>
            )}
            {section.stats && section.stats.length > 0 && (
                <div className="mt-8 grid grid-cols-2 gap-4">
                    {section.stats.map((s) => (
                        <div
                            key={s.label}
                            className="border border-primary bg-primary/20 p-4 text-center"
                        >
                            <span className="mb-1 block text-4xl font-black text-white">
                                {s.value}
                            </span>
                            <span className="text-xs tracking-widest text-primary uppercase">
                                {s.label}
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
}

type LegacyPageProps = PageProps & {
    content: LegacyContent;
};

export default function Legacy() {
    const { content } = usePage<LegacyPageProps>().props;
    const timelineSections = content?.timeline?.sections ?? [];
    const factRows = content?.fact_check_rows?.rows ?? [];
    const legacySchema = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Jenkins Motorsports',
        foundingDate: '1984',
        founder: {
            '@type': 'Person',
            name: 'Tony Jenkins',
        },
        description: 'The gold standard of British Truck Racing since 1984.',
    };

    return (
        <LandingLayout
            title="Legacy | The Dynasty"
            description="Forty Years. Two Generations. The story of Jenkins Motorsports is the story of British Truck Racing itself. Explore the timeline from 1984 to 2026."
            image="/images/tony_jenkins_championship_truck.jpg"
            schema={legacySchema}
        >
            <div className="bg-black text-white">
                {/* Hero Section */}
                <div className="relative flex h-screen items-center justify-center overflow-hidden">
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-40 grayscale"
                        style={{
                            backgroundImage:
                                'url("/images/tony_jenkins_championship_truck.jpg")',
                        }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black via-black/50 to-black" />

                    <div className="relative z-10 container px-4 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                        >
                            <span className="mb-4 block font-heading font-bold tracking-[0.5em] text-primary uppercase">
                                The Chronicle
                            </span>
                            <h1 className="mb-6 font-heading text-6xl leading-none font-black text-white uppercase italic md:text-8xl lg:text-9xl">
                                Forty Years.
                                <br />
                                <span className="bg-gradient-to-r from-white to-white/50 bg-clip-text text-transparent">
                                    Two Generations.
                                </span>
                            </h1>
                            <p className="mx-auto max-w-3xl font-heading text-xl font-bold tracking-widest text-muted-foreground uppercase md:text-2xl">
                                The story of Jenkins Motorsports is the story of
                                British Truck Racing itself.
                            </p>
                        </motion.div>
                    </div>

                    <motion.div
                        className="absolute bottom-10 left-1/2 -translate-x-1/2"
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <div className="flex flex-col items-center gap-2">
                            <span className="text-xs tracking-widest text-muted-foreground uppercase">
                                Begin the Journey
                            </span>
                            <div className="h-12 w-px bg-gradient-to-b from-white to-transparent" />
                        </div>
                    </motion.div>
                </div>

                {timelineSections.map((section) => (
                    <TimelineSection
                        key={`${section.year}-${section.title}`}
                        year={section.year}
                        title={section.title}
                        subTitle={section.subTitle}
                        image={section.image}
                        filterClass={section.filterClass}
                        themeColor={section.themeColor}
                        align={section.align === 'right' ? 'right' : 'left'}
                        content={<LegacySectionBody section={section} />}
                    />
                ))}

                {/* Verified Fact Check Table */}
                <div className="border-t border-white/10 bg-neutral-950 py-24">
                    <div className="container mx-auto px-4 md:px-6">
                        <div className="mx-auto max-w-4xl">
                            <h2 className="mb-12 text-center font-heading text-3xl font-black text-white uppercase italic">
                                Verified{' '}
                                <span className="text-primary">Fact Check</span>
                            </h2>

                            <div className="overflow-hidden border border-white/10">
                                <table className="w-full border-collapse text-left">
                                    <thead className="bg-white/5">
                                        <tr>
                                            <th className="border-b border-white/10 p-4 font-heading text-sm text-muted-foreground uppercase">
                                                Information
                                            </th>
                                            <th className="border-b border-white/10 p-4 font-heading text-sm text-muted-foreground uppercase">
                                                Status
                                            </th>
                                            <th className="border-b border-white/10 p-4 font-heading text-sm text-muted-foreground uppercase">
                                                Verification Detail
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/10">
                                        {factRows.map((row) => (
                                            <tr
                                                key={row.info}
                                                className="transition-colors hover:bg-white/5"
                                            >
                                                <td className="p-4 font-bold text-white">
                                                    {row.info}
                                                </td>
                                                <td className="p-4">
                                                    <span className="inline-flex items-center gap-1 text-xs font-bold tracking-wider text-green-500 uppercase">
                                                        <BadgeCheck className="h-4 w-4" />{' '}
                                                        {row.status}
                                                    </span>
                                                </td>
                                                <td className="p-4 text-sm text-muted-foreground">
                                                    {row.detail}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </LandingLayout>
    );
}
