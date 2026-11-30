import { Link, useForm, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    CheckCircle2,
    Facebook,
    Instagram,
    Loader2,
    Mail,
    type LucideIcon,
} from 'lucide-react';
import type { FormEventHandler } from 'react';
import { useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { flattenNavLeaves } from '@/lib/nav-links';
import type { SharedData } from '@/types';
import type { NavLinkEntry } from '@/types/motorsport';

export default function Footer() {
    const currentYear = new Date().getFullYear();
    const { site } = usePage<SharedData>().props;

    const social = site.social as
        { facebook?: string; instagram?: string } | undefined;

    const shopUrl = useMemo(() => {
        const raw = site.nav_links;
        const leaves = Array.isArray(raw)
            ? flattenNavLeaves(raw as NavLinkEntry[])
            : [];

        const fromNav = leaves.find((l) => l.name === 'Shop')?.href;

        return fromNav || import.meta.env.VITE_SHOP_URL || '/';
    }, [site.nav_links]);

    const developerCredit = site['footer.developer_credit'] as
        { label?: string; url?: string } | undefined;
    const newsletter = site['footer.newsletter'] as
        { headline?: string; body?: string } | undefined;

    const {
        data,
        setData,
        post,
        processing,
        errors,
        recentlySuccessful,
        reset,
    } = useForm({
        email: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post('/newsletter/subscribe', {
            onSuccess: () => reset(),
        });
    };

    return (
        <footer className="relative overflow-hidden border-t border-white/5 bg-[#0a0a0a]">
            {/* Decorative Top Gradient Line - Racing Stripes */}
            <div className="absolute top-0 left-0 flex h-1.5 w-full">
                <div className="-ml-2 w-1/3 -skew-x-12 bg-primary" />
                <div className="w-1/6 -skew-x-12 bg-destructive" />
                <div className="w-1/2 -skew-x-12 bg-black" />
            </div>

            {/* Background Elements */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {/* Large Watermark */}
                <div className="absolute -right-12 -bottom-24 z-0 font-heading text-[15rem] leading-none font-black tracking-tighter text-white/5 italic select-none">
                    JENKINS
                </div>
                {/* Subtle Grid Pattern */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage:
                            'radial-gradient(#ffffff 1px, transparent 1px)',
                        backgroundSize: '32px 32px',
                    }}
                />
            </div>

            {/* Newsletter / CTA Section - Floating Card Style */}
            <div className="relative z-10 container mx-auto -mt-8 mb-16 px-4 md:px-6">
                <div className="group relative overflow-hidden rounded-sm border border-white/10 bg-neutral-900/80 p-8 shadow-2xl backdrop-blur-md md:p-12">
                    <div className="absolute inset-0 bg-linear-to-r from-primary/10 via-transparent to-transparent opacity-50" />
                    <div className="relative z-10 flex flex-col items-center justify-between gap-10 lg:flex-row">
                        <div className="max-w-2xl text-center lg:text-left">
                            <h3 className="mb-3 font-heading text-3xl font-black tracking-wide text-white uppercase italic md:text-4xl">
                                {newsletter?.headline ?? 'Winter wire'}
                            </h3>
                            <p className="text-lg leading-relaxed font-medium text-muted-foreground">
                                {newsletter?.body ??
                                    'One list for the title story, workshop notes, and 2027 ticket alerts.'}
                            </p>
                        </div>

                        <form
                            onSubmit={submit}
                            className="w-full lg:w-auto lg:min-w-[320px]"
                        >
                            <div className="flex flex-col gap-4">
                                <div className="group/input relative">
                                    <Input
                                        type="email"
                                        placeholder="ENTER YOUR EMAIL ADDRESS"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData('email', e.target.value)
                                        }
                                        disabled={processing}
                                        className="h-14 rounded-none border-white/10 bg-black/40 pr-14 pl-6 font-bold tracking-widest text-white uppercase italic transition-all duration-300 group-hover/input:border-white/20 placeholder:text-white/30 focus-visible:border-primary focus-visible:ring-primary"
                                    />
                                    <Mail className="absolute top-1/2 right-5 h-5 w-5 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within/input:text-primary" />
                                </div>
                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="h-14 w-full -skew-x-6 transform rounded-none bg-white font-heading text-lg font-black tracking-wider text-black uppercase italic transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:text-white hover:shadow-[0_10px_20px_-10px_rgba(var(--primary),0.5)]"
                                >
                                    <span className="flex skew-x-6 items-center justify-center gap-2">
                                        {processing ? (
                                            <Loader2 className="h-5 w-5 animate-spin" />
                                        ) : (
                                            'Subscribe Now'
                                        )}
                                        {!processing && (
                                            <ArrowRight className="h-5 w-5" />
                                        )}
                                    </span>
                                </Button>
                            </div>

                            {errors.email && (
                                <p className="mt-3 flex animate-in items-center gap-2 text-sm font-bold text-destructive uppercase italic fade-in slide-in-from-top-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-destructive" />{' '}
                                    {errors.email}
                                </p>
                            )}

                            {recentlySuccessful && (
                                <p className="mt-3 flex animate-in items-center gap-2 text-sm font-bold text-green-500 uppercase italic fade-in slide-in-from-top-2">
                                    <CheckCircle2 className="h-4 w-4" /> Welcome
                                    to the team!
                                </p>
                            )}
                        </form>
                    </div>
                </div>
            </div>

            <div className="relative z-10 container mx-auto px-4 pb-16 md:px-6">
                <div className="mb-20 grid grid-cols-1 gap-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
                    {/* Brand Section */}
                    <div className="space-y-8 lg:col-span-5">
                        <Link
                            href="/"
                            className="group inline-block rounded-sm focus:ring-2 focus:ring-primary focus:outline-none"
                        >
                            <img
                                src="/images/Jenkins_logo_with_text_color_white.png"
                                alt="Jenkins Motorsports"
                                className="h-24 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                            />
                        </Link>
                        <p className="max-w-md border-l-2 border-primary/30 py-1 pl-6 text-lg leading-relaxed text-muted-foreground">
                            The gold standard of British Truck Racing. <br />
                            <span className="font-bold text-white">
                                Since 1984.
                            </span>
                        </p>

                        <div className="flex items-center gap-3 pt-4">
                            {social?.facebook && (
                                <SocialLink
                                    href={social.facebook}
                                    icon={Facebook}
                                    label="Facebook"
                                />
                            )}
                            {social?.instagram && (
                                <SocialLink
                                    href={social.instagram}
                                    icon={Instagram}
                                    label="Instagram"
                                />
                            )}
                        </div>
                    </div>

                    {/* Navigation Columns - Staggered Layout */}
                    <div className="pt-4 md:col-span-1 lg:col-span-2">
                        <h4 className="mb-8 flex items-center gap-3 font-heading text-xl font-bold text-white uppercase">
                            <span className="h-1 w-8 -skew-x-12 bg-primary" />{' '}
                            Team
                        </h4>
                        <ul className="space-y-5">
                            <FooterLink href="/the-machine">
                                The Machine
                            </FooterLink>
                            <FooterLink href="/legacy">Legacy</FooterLink>
                            <FooterLink href="/drivers/david-jenkins">
                                David Jenkins
                            </FooterLink>
                            <FooterLink href="/press">Press kit</FooterLink>
                            <FooterLink href="/contact">Contact</FooterLink>
                            <FooterLink href={shopUrl} external={true}>
                                Shop
                            </FooterLink>
                            <FooterLink href="/gallery">Gallery</FooterLink>
                        </ul>
                    </div>

                    <div className="pt-4 md:col-span-1 lg:col-span-2">
                        <h4 className="mb-8 flex items-center gap-3 font-heading text-xl font-bold text-white uppercase">
                            <span className="h-1 w-8 -skew-x-12 bg-destructive" />{' '}
                            Racing
                        </h4>
                        <ul className="space-y-5">
                            <FooterLink href="/season/2027-btrc">
                                2027 Calendar
                            </FooterLink>
                            <FooterLink href="/season/2026-btrc">
                                2026 Archive
                            </FooterLink>
                            <FooterLink href="/le-mans">Le Mans 24h</FooterLink>
                            <FooterLink href="/championship">
                                Championship
                            </FooterLink>
                            <FooterLink href="/blog">Paddock Pass</FooterLink>
                        </ul>
                    </div>

                    {/* Compact Partner Card */}
                    <div className="pt-2 md:col-span-2 lg:col-span-3">
                        <div className="group relative h-full overflow-hidden rounded-sm border border-white/10 bg-white/5 p-8 transition-colors duration-500 hover:bg-white/10">
                            <div className="absolute top-0 right-0 transform p-6 opacity-10 transition-all duration-500 group-hover:scale-125 group-hover:-rotate-12 group-hover:opacity-20">
                                <ArrowRight className="h-32 w-32 -rotate-45" />
                            </div>

                            <div className="relative z-10 flex h-full flex-col justify-between">
                                <div>
                                    <h4 className="mb-3 font-heading text-2xl font-black text-white uppercase italic">
                                        Partner <br /> With Us
                                    </h4>
                                    <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                                        Align your brand with maximum torque and
                                        visibility.
                                    </p>
                                </div>
                                <Link
                                    href="/partners"
                                    className="inline-flex -skew-x-6 items-center gap-3 border-2 border-primary/20 bg-transparent px-6 py-3 text-sm font-bold tracking-wider text-primary uppercase transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white"
                                >
                                    <span className="skew-x-6">
                                        Partnership Deck
                                    </span>{' '}
                                    <ArrowRight className="h-4 w-4 skew-x-6 transition-transform group-hover:translate-x-1" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">
                    <div className="flex flex-col items-center gap-1 md:items-start">
                        <p className="font-mono text-xs tracking-wide text-white/40">
                            &copy; {currentYear} JENKINS MOTORSPORTS. EST 1984.
                        </p>
                        <a
                            href={
                                developerCredit?.url ??
                                'https://pedsolution.com'
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-[10px] tracking-wider text-white/20 uppercase transition-colors hover:text-primary"
                        >
                            {developerCredit?.label ??
                                'Developed by PED Solution Studios'}
                        </a>
                    </div>
                    <div className="flex flex-wrap justify-center gap-8">
                        {[
                            'Privacy Policy',
                            'Terms of Service',
                            'Cookie Policy',
                            'Contact',
                        ].map((item) => (
                            <Link
                                key={item}
                                href={`/${item.toLowerCase().replace(/ /g, '-')}`}
                                className="group relative py-1 text-xs font-bold tracking-widest text-white/40 uppercase transition-colors hover:text-primary"
                            >
                                {item}
                                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full" />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}

function SocialLink({
    href,
    icon: Icon,
    label,
}: {
    href: string;
    icon: LucideIcon;
    label: string;
}) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-sm bg-white/5 text-white/60 transition-all duration-300 hover:bg-primary hover:text-white"
            aria-label={label}
        >
            <Icon className="h-5 w-5" />
        </a>
    );
}

function FooterLink({
    href,
    children,
    external,
}: {
    href: string;
    children: React.ReactNode;
    external?: boolean;
}) {
    if (external) {
        return (
            <li>
                <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block text-muted-foreground transition-all duration-300 hover:pl-2 hover:text-white"
                >
                    <span className="relative z-10">{children}</span>
                    <span className="absolute top-1/2 left-0 h-0.5 w-0 -translate-y-1/2 bg-primary transition-all duration-300 group-hover:w-2" />
                </a>
            </li>
        );
    }

    return (
        <li>
            <Link
                href={href}
                className="group relative block text-muted-foreground transition-all duration-300 hover:pl-2 hover:text-white"
            >
                <span className="relative z-10">{children}</span>
                <span className="absolute top-1/2 left-0 h-0.5 w-0 -translate-y-1/2 bg-primary transition-all duration-300 group-hover:w-2" />
            </Link>
        </li>
    );
}
