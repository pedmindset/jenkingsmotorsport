import { Link } from '@inertiajs/react';
import { ArrowRight, Check, GlassWater, Star, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

export default function SponsorshipTiers() {
    return (
        <section id="sponsors" className="relative bg-black py-24">
            <div
                className="absolute inset-0 bg-cover bg-center opacity-40"
                style={{
                    backgroundImage:
                        'url("/images/multiple_trucks_on_racing_tracks.jpg")',
                }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />

            <div className="relative z-10 container mx-auto px-4 md:px-6">
                <div className="mb-16 text-center">
                    <span className="mb-2 block font-heading font-bold tracking-widest text-destructive uppercase">
                        Commercial Partners
                    </span>
                    <h2 className="font-heading text-5xl font-black text-white uppercase italic md:text-6xl">
                        Drive <span className="text-primary">ROI</span>
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                        Connect with 100,000+ spectators and decision-makers in
                        the logistics industry.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {/* Technical Partner */}
                    <Card className="group border-x border-t-4 border-b border-border/20 border-t-destructive bg-secondary/40 backdrop-blur transition-transform duration-300 hover:-translate-y-2">
                        <CardHeader>
                            <Wrench className="mb-4 h-10 w-10 text-destructive" />
                            <CardTitle className="font-heading text-2xl font-bold text-white uppercase italic">
                                Technical Partner
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="h-12 text-sm text-muted-foreground">
                                Prove product superiority in a real-world R&D
                                lab.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex gap-2 text-sm text-gray-300">
                                    <Check className="h-4 w-4 text-destructive" />{' '}
                                    Data-sharing rights
                                </li>
                                <li className="flex gap-2 text-sm text-gray-300">
                                    <Check className="h-4 w-4 text-destructive" />{' '}
                                    "Tested by Jenkins" Case Studies
                                </li>
                                <li className="flex gap-2 text-sm text-gray-300">
                                    <Check className="h-4 w-4 text-destructive" />{' '}
                                    Specific parts branding
                                </li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button
                                variant="outline"
                                className="w-full border-white/10 font-heading font-bold uppercase italic transition-colors hover:bg-destructive hover:text-white"
                                asChild
                            >
                                <Link href="/contact?tier=technical">
                                    Inquire
                                </Link>
                            </Button>
                        </CardFooter>
                    </Card>

                    {/* Title Partner (Premium) */}
                    <Card className="group relative z-10 scale-105 border-x border-t-4 border-b border-white/10 border-t-primary bg-secondary/60 shadow-2xl shadow-primary/20 backdrop-blur">
                        <div className="absolute top-0 right-0 -mt-3 mr-3 skew-x-[-12deg] bg-primary px-3 py-1 text-xs font-bold text-white uppercase italic shadow-lg">
                            Most Exclusive
                        </div>
                        <CardHeader>
                            <Star className="mb-4 h-12 w-12 text-primary" />
                            <CardTitle className="font-heading text-3xl font-bold text-white uppercase italic">
                                Title Partner
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="h-12 text-sm text-muted-foreground">
                                Dominant placement and full naming rights.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex gap-2 text-sm text-white">
                                    <Check className="h-4 w-4 text-primary" />{' '}
                                    Full "Naming Rights"
                                </li>
                                <li className="flex gap-2 text-sm text-white">
                                    <Check className="h-4 w-4 text-primary" />{' '}
                                    Primary Livery Branding
                                </li>
                                <li className="flex gap-2 text-sm text-white">
                                    <Check className="h-4 w-4 text-primary" />{' '}
                                    Digital Content Strategy
                                </li>
                                <li className="flex gap-2 text-sm text-white">
                                    <Check className="h-4 w-4 text-primary" />{' '}
                                    Driver Appearances
                                </li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button
                                className="w-full bg-primary py-6 font-heading text-lg font-bold text-white uppercase italic shadow-lg shadow-primary/20 hover:bg-primary/90"
                                asChild
                            >
                                <Link href="/contact?tier=title">
                                    Become a Partner{' '}
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </CardFooter>
                    </Card>

                    {/* Hospitality Partner */}
                    <Card className="group border-x border-t-4 border-b border-border/20 border-t-white bg-secondary/40 backdrop-blur transition-transform duration-300 hover:-translate-y-2">
                        <CardHeader>
                            <GlassWater className="mb-4 h-10 w-10 text-white" />
                            <CardTitle className="font-heading text-2xl font-bold text-white uppercase italic">
                                Hospitality
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="h-12 text-sm text-muted-foreground">
                                High-impact B2B networking in the paddock.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex gap-2 text-sm text-gray-300">
                                    <Check className="h-4 w-4 text-white" />{' '}
                                    Private Paddock Area
                                </li>
                                <li className="flex gap-2 text-sm text-gray-300">
                                    <Check className="h-4 w-4 text-white" /> VIP
                                    Race Day Passes
                                </li>
                                <li className="flex gap-2 text-sm text-gray-300">
                                    <Check className="h-4 w-4 text-white" />{' '}
                                    Client Networking
                                </li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button
                                variant="outline"
                                className="w-full border-white/10 font-heading font-bold uppercase italic transition-colors hover:bg-white hover:text-black"
                                asChild
                            >
                                <Link href="/contact?tier=hospitality">
                                    Inquire
                                </Link>
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </section>
    );
}
