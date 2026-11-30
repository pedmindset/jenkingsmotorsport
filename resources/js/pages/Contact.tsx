import { Head, useForm, usePage } from '@inertiajs/react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import LandingLayout from '@/layouts/LandingLayout';
import type { SharedData } from '@/types';
import type { SiteContact } from '@/types/motorsport';

const fallbackAddressLines = [
    'Wood Farm, Stone Aston Estate,',
    'Stafford, Staffordshire,',
    'ST18 9SD, United Kingdom',
];

const fallbackEmails = [
    { label: 'GENERAL', address: 'info@jenkinstrucksports.com' },
    { label: 'SPONSORSHIP', address: 'partner@jenkinstrucksports.com' },
    { label: 'PRESS', address: 'press@jenkinstrucksports.com' },
];

export default function Contact() {
    const [formType, setFormType] = useState<'contact' | 'sponsorship'>(
        'contact',
    );
    const params = new URLSearchParams(window.location.search);
    const tierParam = params.get('tier');

    const { site } = usePage<SharedData>().props;
    const contact = (site.contact as SiteContact | undefined) ?? {};

    const addressLines = contact.address_lines ?? fallbackAddressLines;
    const emails = contact.emails ?? fallbackEmails;

    const phoneDisplay = contact.phone_display ?? '+44 7907 777177';
    const phoneE164 = contact.phone_e164 ?? '+447907777177';

    const pressBlurb =
        contact.press_blurb ??
        'For media accreditation, interview requests, and high-res asset access, please contact our press office directly.';

    const contactSchema = useMemo(
        () => ({
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: 'Contact Jenkins Motorsports',
            mainEntity: {
                '@type': 'Organization',
                name: 'Jenkins Motorsports',
                address: {
                    '@type': 'PostalAddress',
                    streetAddress: addressLines[0]?.replace(/,$/, '') ?? '',
                    addressLocality: 'Stafford',
                    addressRegion: 'Staffordshire',
                    postalCode: 'ST18 9SD',
                    addressCountry: 'UK',
                },
                telephone: phoneDisplay,
                email: emails[0]?.address ?? 'info@jenkinstrucksports.com',
            },
        }),
        [addressLines, emails, phoneDisplay],
    );
    const sponsorshipForm = useForm({
        name: '',
        email: '',
        company: '',
        interest_tier: tierParam || 'hospitality',
        message: '',
    });

    // General Contact Form
    const contactForm = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const submitSponsorship = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        sponsorshipForm.post('/sponsorship', {
            onSuccess: () => sponsorshipForm.reset(),
        });
    };

    const submitContact = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        contactForm.post('/contact', {
            onSuccess: () => contactForm.reset(),
        });
    };

    const isSuccess =
        formType === 'contact'
            ? contactForm.recentlySuccessful
            : sponsorshipForm.recentlySuccessful;

    return (
        <LandingLayout
            title="Contact Us"
            description="Get in touch with Jenkins Motorsports. Champions in British Truck Racing. Based in Stafford, Staffordshire."
            schema={contactSchema}
        >
            <Head title="Contact Us" />

            {/* Hero Section */}
            <div className="relative overflow-hidden bg-black pt-32 pb-12 md:pt-48 md:pb-24">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]" />
                <div className="absolute inset-0 bg-primary/5 mix-blend-overlay" />

                <div className="relative z-10 container mx-auto px-4 text-center md:px-6">
                    <span className="mb-4 block font-heading font-bold tracking-widest text-primary uppercase">
                        Get in Touch
                    </span>
                    <h1 className="mb-6 font-heading text-5xl font-black text-white uppercase italic md:text-7xl">
                        Start Your{' '}
                        <span className="bg-linear-to-r from-primary to-destructive bg-clip-text text-transparent">
                            Engine
                        </span>
                    </h1>
                    <p className="mx-auto max-w-2xl text-xl text-muted-foreground">
                        Connect with the champions. Whether it's a partnership
                        inquiry or a general question, we're ready to listen.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-24 md:px-6">
                <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
                    {/* Contact Info */}
                    <div>
                        <h2 className="mb-8 border-l-4 border-primary pl-6 font-heading text-3xl font-bold text-white uppercase italic">
                            Mission Control
                        </h2>

                        <div className="space-y-8">
                            <div className="group flex items-start gap-4">
                                <div className="rounded-sm border border-primary/20 bg-primary/10 p-3 transition-colors group-hover:bg-primary/20">
                                    <MapPin className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="mb-1 font-bold tracking-wider text-white uppercase">
                                        Workshop & Office
                                    </h3>
                                    <p className="leading-relaxed text-muted-foreground">
                                        {addressLines.map((line) => (
                                            <span key={line}>
                                                {line}
                                                <br />
                                            </span>
                                        ))}
                                    </p>
                                </div>
                            </div>

                            <div className="group flex items-start gap-4">
                                <div className="rounded-sm border border-primary/20 bg-primary/10 p-3 transition-colors group-hover:bg-primary/20">
                                    <Mail className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="mb-1 font-bold tracking-wider text-white uppercase">
                                        Email Us
                                    </h3>
                                    <div className="space-y-1">
                                        {emails.map((row) => (
                                            <p
                                                key={row.address}
                                                className="flex items-center gap-2 text-muted-foreground"
                                            >
                                                <span className="w-24 text-xs text-white/40">
                                                    {row.label}:
                                                </span>
                                                <a
                                                    href={`mailto:${row.address}`}
                                                    className="transition-colors hover:text-primary"
                                                >
                                                    {row.address}
                                                </a>
                                            </p>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="group flex items-start gap-4">
                                <div className="rounded-sm border border-primary/20 bg-primary/10 p-3 transition-colors group-hover:bg-primary/20">
                                    <Phone className="h-6 w-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="mb-1 font-bold tracking-wider text-white uppercase">
                                        Call Us
                                    </h3>
                                    <p className="text-muted-foreground">
                                        <a
                                            href={`tel:${phoneE164}`}
                                            className="font-mono transition-colors hover:text-primary"
                                        >
                                            {phoneDisplay}
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="group relative mt-12 overflow-hidden rounded-lg border border-white/10 bg-secondary/20 p-8 backdrop-blur-sm">
                            <div className="absolute top-0 right-0 -mt-16 -mr-16 h-32 w-32 bg-primary/5 blur-3xl transition-colors group-hover:bg-primary/10" />
                            <h3 className="mb-4 font-heading text-xl font-bold text-white uppercase">
                                Press Inquiries
                            </h3>
                            <p className="mb-4 text-muted-foreground">
                                {pressBlurb}
                            </p>
                            <Button
                                variant="outline"
                                className="w-full skew-x-[-12deg] border-white/10 hover:bg-white/5"
                            >
                                <span className="skew-x-[12deg]">
                                    Access Press Area
                                </span>
                            </Button>
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="rounded-lg border border-white/10 bg-secondary/10 p-8">
                        <div className="mb-8 flex rounded-sm bg-black/40 p-1">
                            <button
                                onClick={() => setFormType('contact')}
                                className={`flex-1 py-3 text-sm font-bold tracking-wider uppercase transition-all ${formType === 'contact' ? 'skew-x-[-6deg] bg-primary text-white' : 'text-muted-foreground'}`}
                            >
                                <span
                                    className={
                                        formType === 'contact'
                                            ? 'inline-block skew-x-[6deg]'
                                            : ''
                                    }
                                >
                                    General Contact
                                </span>
                            </button>
                            <button
                                onClick={() => setFormType('sponsorship')}
                                className={`flex-1 py-3 text-sm font-bold tracking-wider uppercase transition-all ${formType === 'sponsorship' ? 'skew-x-[-6deg] bg-primary text-white' : 'text-muted-foreground'}`}
                            >
                                <span
                                    className={
                                        formType === 'sponsorship'
                                            ? 'inline-block skew-x-[6deg]'
                                            : ''
                                    }
                                >
                                    Sponsorship
                                </span>
                            </button>
                        </div>

                        <h2 className="mb-8 font-heading text-3xl font-bold text-white uppercase italic">
                            {formType === 'contact'
                                ? 'Send a Message'
                                : 'Sponsorship Enquiry'}
                        </h2>

                        {isSuccess ? (
                            <div className="animate-in rounded-lg border border-green-500/20 bg-green-500/10 p-6 text-center duration-300 fade-in zoom-in">
                                <h3 className="mb-2 text-xl font-bold text-green-500">
                                    Message Sent!
                                </h3>
                                <p className="text-muted-foreground">
                                    {formType === 'contact'
                                        ? "Thank you for reaching out. We'll get back to you shortly."
                                        : "Thank you for your interest in partnering with us. We'll be in touch soon."}
                                </p>
                                <Button
                                    variant="link"
                                    className="mt-4 text-primary"
                                    onClick={() => {
                                        contactForm.reset();
                                        sponsorshipForm.reset();
                                    }}
                                >
                                    Send another message
                                </Button>
                            </div>
                        ) : formType === 'contact' ? (
                            <form
                                onSubmit={submitContact}
                                className="space-y-6"
                            >
                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label
                                            htmlFor="c-name"
                                            className="text-white"
                                        >
                                            Your Name
                                        </Label>
                                        <Input
                                            id="c-name"
                                            value={contactForm.data.name}
                                            onChange={(e) =>
                                                contactForm.setData(
                                                    'name',
                                                    e.target.value,
                                                )
                                            }
                                            className="border-white/10 bg-black/50 text-white"
                                            placeholder="John Doe"
                                        />
                                        {contactForm.errors.name && (
                                            <p className="text-sm text-destructive">
                                                {contactForm.errors.name}
                                            </p>
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <Label
                                            htmlFor="c-email"
                                            className="text-white"
                                        >
                                            Email Address
                                        </Label>
                                        <Input
                                            id="c-email"
                                            type="email"
                                            value={contactForm.data.email}
                                            onChange={(e) =>
                                                contactForm.setData(
                                                    'email',
                                                    e.target.value,
                                                )
                                            }
                                            className="border-white/10 bg-black/50 text-white"
                                            placeholder="john@example.com"
                                        />
                                        {contactForm.errors.email && (
                                            <p className="text-sm text-destructive">
                                                {contactForm.errors.email}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label
                                        htmlFor="subject"
                                        className="text-white"
                                    >
                                        Subject
                                    </Label>
                                    <Input
                                        id="subject"
                                        value={contactForm.data.subject}
                                        onChange={(e) =>
                                            contactForm.setData(
                                                'subject',
                                                e.target.value,
                                            )
                                        }
                                        className="border-white/10 bg-black/50 text-white"
                                        placeholder="What's this about?"
                                    />
                                    {contactForm.errors.subject && (
                                        <p className="text-sm text-destructive">
                                            {contactForm.errors.subject}
                                        </p>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <Label
                                        htmlFor="c-message"
                                        className="text-white"
                                    >
                                        Message
                                    </Label>
                                    <Textarea
                                        id="c-message"
                                        value={contactForm.data.message}
                                        onChange={(e) =>
                                            contactForm.setData(
                                                'message',
                                                e.target.value,
                                            )
                                        }
                                        className="min-h-[150px] border-white/10 bg-black/50 text-white"
                                        placeholder="How can we help you?"
                                    />
                                    {contactForm.errors.message && (
                                        <p className="text-sm text-destructive">
                                            {contactForm.errors.message}
                                        </p>
                                    )}
                                </div>
                                <Button
                                    type="submit"
                                    className="h-12 w-full skew-x-[-12deg] text-lg font-bold"
                                    variant="destructive"
                                    disabled={contactForm.processing}
                                >
                                    <span className="skew-x-[12deg]">
                                        {contactForm.processing
                                            ? 'Sending...'
                                            : 'Send Message'}
                                    </span>
                                </Button>
                            </form>
                        ) : (
                            <form
                                onSubmit={submitSponsorship}
                                className="space-y-6"
                            >
                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label
                                            htmlFor="s-name"
                                            className="text-white"
                                        >
                                            Representative Name
                                        </Label>
                                        <Input
                                            id="s-name"
                                            value={sponsorshipForm.data.name}
                                            onChange={(e) =>
                                                sponsorshipForm.setData(
                                                    'name',
                                                    e.target.value,
                                                )
                                            }
                                            className="border-white/10 bg-black/50 text-white"
                                            placeholder="John Doe"
                                        />
                                        {sponsorshipForm.errors.name && (
                                            <p className="text-sm text-destructive">
                                                {sponsorshipForm.errors.name}
                                            </p>
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <Label
                                            htmlFor="s-email"
                                            className="text-white"
                                        >
                                            Work Email
                                        </Label>
                                        <Input
                                            id="s-email"
                                            type="email"
                                            value={sponsorshipForm.data.email}
                                            onChange={(e) =>
                                                sponsorshipForm.setData(
                                                    'email',
                                                    e.target.value,
                                                )
                                            }
                                            className="border-white/10 bg-black/50 text-white"
                                            placeholder="john@company.com"
                                        />
                                        {sponsorshipForm.errors.email && (
                                            <p className="text-sm text-destructive">
                                                {sponsorshipForm.errors.email}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label
                                            htmlFor="company"
                                            className="text-white"
                                        >
                                            Company Name
                                        </Label>
                                        <Input
                                            id="company"
                                            value={sponsorshipForm.data.company}
                                            onChange={(e) =>
                                                sponsorshipForm.setData(
                                                    'company',
                                                    e.target.value,
                                                )
                                            }
                                            className="border-white/10 bg-black/50 text-white"
                                            placeholder="Your Company Ltd."
                                        />
                                        {sponsorshipForm.errors.company && (
                                            <p className="text-sm text-destructive">
                                                {sponsorshipForm.errors.company}
                                            </p>
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <Label
                                            htmlFor="tier"
                                            className="text-white"
                                        >
                                            Proposed Partnership
                                        </Label>
                                        <Select
                                            value={
                                                sponsorshipForm.data
                                                    .interest_tier
                                            }
                                            onValueChange={(val) =>
                                                sponsorshipForm.setData(
                                                    'interest_tier',
                                                    val,
                                                )
                                            }
                                        >
                                            <SelectTrigger className="border-white/10 bg-black/50 text-white">
                                                <SelectValue placeholder="Select tier" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="hospitality">
                                                    Hospitality Packages
                                                </SelectItem>
                                                <SelectItem value="technical">
                                                    Technical Partnership
                                                </SelectItem>
                                                <SelectItem value="primary">
                                                    Primary Sponsorship
                                                </SelectItem>
                                                <SelectItem value="title">
                                                    Title Sponsorship (Tier 1)
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                        {sponsorshipForm.errors
                                            .interest_tier && (
                                            <p className="text-sm text-destructive">
                                                {
                                                    sponsorshipForm.errors
                                                        .interest_tier
                                                }
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label
                                        htmlFor="s-message"
                                        className="text-white"
                                    >
                                        Partnership Overview
                                    </Label>
                                    <Textarea
                                        id="s-message"
                                        value={sponsorshipForm.data.message}
                                        onChange={(e) =>
                                            sponsorshipForm.setData(
                                                'message',
                                                e.target.value,
                                            )
                                        }
                                        className="min-h-[150px] border-white/10 bg-black/50 text-white"
                                        placeholder="Tell us about your sponsorship goals..."
                                    />
                                    {sponsorshipForm.errors.message && (
                                        <p className="text-sm text-destructive">
                                            {sponsorshipForm.errors.message}
                                        </p>
                                    )}
                                </div>
                                <Button
                                    type="submit"
                                    className="h-12 w-full skew-x-[-12deg] text-lg font-bold"
                                    variant="destructive"
                                    disabled={sponsorshipForm.processing}
                                >
                                    <span className="skew-x-[12deg]">
                                        {sponsorshipForm.processing
                                            ? 'Sending Enquiry...'
                                            : 'Request Partnership'}
                                    </span>
                                </Button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </LandingLayout>
    );
}
