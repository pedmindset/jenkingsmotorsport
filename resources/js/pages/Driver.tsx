import type { PageProps } from '@inertiajs/core';
import { Link, usePage } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import LandingLayout from '@/layouts/LandingLayout';

type DriverPayload = {
    name: string;
    slug: string;
    truck: string | null;
    racingNumber: string | null;
    bio: string | null;
    profileImage: string | null;
};

type CareerRow = {
    year: string | number;
    result: string;
    division: string;
    highlight: boolean;
};

type DriverPageProps = PageProps & {
    driver: DriverPayload;
    careerResults: CareerRow[];
    meta?: { title?: string; description?: string; image?: string };
};

/**
 * Public team-driver page. Career rows come from the existing admin records.
 */
export default function Driver() {
    const { driver, careerResults, meta } = usePage<DriverPageProps>().props;

    return (
        <LandingLayout
            title={meta?.title ?? `${driver.name} | Jenkins Motorsports`}
            description={meta?.description}
            image={
                meta?.image ??
                driver.profileImage ??
                '/images/jenkins-2026-champion-trophy.webp'
            }
        >
            <div className="min-h-screen bg-black">
                <div className="container mx-auto grid grid-cols-1 gap-12 px-4 pt-32 pb-24 md:px-6 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                        {driver.profileImage ? (
                            <img
                                src={driver.profileImage}
                                alt={driver.name}
                                className="aspect-square w-full max-w-sm border border-white/10 object-cover"
                            />
                        ) : (
                            <div className="flex aspect-square w-full max-w-sm items-center justify-center border border-dashed border-white/20 text-sm tracking-widest text-white/50 uppercase">
                                Needs owner media
                            </div>
                        )}
                    </div>
                    <div className="lg:col-span-8">
                        <p className="mb-3 font-heading text-sm tracking-[0.3em] text-primary uppercase">
                            #{driver.racingNumber ?? '69'} {driver.truck}
                        </p>
                        <h1 className="mb-6 font-heading text-5xl font-black text-white uppercase italic md:text-7xl">
                            {driver.name}
                        </h1>
                        <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
                            {driver.bio}
                        </p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-6">
                            <Link
                                href="/championship"
                                className="inline-flex items-center gap-2 font-bold tracking-widest text-primary uppercase hover:text-white"
                            >
                                Championship <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link
                                href="/season/2027-btrc"
                                className="inline-flex items-center gap-2 font-bold tracking-widest text-primary uppercase hover:text-white"
                            >
                                2027 calendar <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="container mx-auto px-4 pb-24 md:px-6">
                    <h2 className="mb-6 font-heading text-3xl font-black text-white uppercase italic">
                        Career results
                    </h2>
                    <p className="mb-6 max-w-2xl text-sm text-muted-foreground">
                        A crew grid is not on this page. Crew names are not
                        stored on the site.
                    </p>
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                        {careerResults.map((row) => (
                            <div
                                key={`${row.year}-${row.result}`}
                                className={`border p-4 ${row.highlight ? 'border-primary bg-primary/10' : 'border-white/10'}`}
                            >
                                <span className="block font-heading text-2xl font-black text-white">
                                    {row.year}
                                </span>
                                <span className="mt-2 block text-sm font-bold tracking-wider text-primary uppercase">
                                    {row.result}
                                </span>
                                <span className="mt-1 block text-xs text-muted-foreground">
                                    {row.division}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </LandingLayout>
    );
}
