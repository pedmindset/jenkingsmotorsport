import { motion } from 'framer-motion';
import LandingLayout from '@/layouts/LandingLayout';

export default function CookiePolicy() {
    return (
        <LandingLayout
            title="Cookie Policy"
            description="Learn about how Jenkins Motorsports uses cookies on our website."
        >
            <div className="relative min-h-screen bg-background">
                {/* Hero Section */}
                <div className="relative flex h-[30vh] min-h-[300px] items-center justify-center overflow-hidden bg-black">
                    <div className="absolute inset-0 bg-linear-to-b from-black to-background" />
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="relative z-10 container mx-auto px-4 text-center md:px-6"
                    >
                        <h1 className="font-heading text-5xl font-black text-white uppercase italic md:text-7xl">
                            Cookie <span className="text-primary">Policy</span>
                        </h1>
                    </motion.div>
                </div>

                {/* Content */}
                <div className="container mx-auto px-4 py-16 md:px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="prose prose-invert prose-lg mx-auto max-w-4xl"
                    >
                        <div className="space-y-8 border border-white/10 bg-neutral-900/50 p-8 md:p-12">
                            <section>
                                <h2 className="mb-4 border-l-4 border-primary pl-4 font-heading text-3xl font-bold text-white uppercase italic">
                                    What Are Cookies
                                </h2>
                                <p className="leading-relaxed text-muted-foreground">
                                    Cookies are small text files that are placed
                                    on your computer or mobile device when you
                                    visit our website. They are widely used to
                                    make websites work more efficiently and
                                    provide information to website owners.
                                </p>
                            </section>

                            <section>
                                <h2 className="mb-4 border-l-4 border-primary pl-4 font-heading text-3xl font-bold text-white uppercase italic">
                                    How We Use Cookies
                                </h2>
                                <p className="mb-4 leading-relaxed text-muted-foreground">
                                    Jenkins Motorsports uses cookies to:
                                </p>
                                <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                                    <li>
                                        Remember your preferences and settings
                                    </li>
                                    <li>
                                        Analyze how you use our website to
                                        improve user experience
                                    </li>
                                    <li>
                                        Enable essential website functionality
                                    </li>
                                    <li>Provide social media features</li>
                                </ul>
                            </section>

                            <section>
                                <h2 className="mb-4 border-l-4 border-primary pl-4 font-heading text-3xl font-bold text-white uppercase italic">
                                    Types of Cookies We Use
                                </h2>
                                <div className="space-y-4">
                                    <div className="border-l-2 border-primary/30 pl-6">
                                        <h3 className="mb-2 font-heading text-xl font-bold text-white uppercase">
                                            Essential Cookies
                                        </h3>
                                        <p className="text-muted-foreground">
                                            Required for the website to function
                                            properly. These cannot be disabled.
                                        </p>
                                    </div>
                                    <div className="border-l-2 border-primary/30 pl-6">
                                        <h3 className="mb-2 font-heading text-xl font-bold text-white uppercase">
                                            Analytics Cookies
                                        </h3>
                                        <p className="text-muted-foreground">
                                            Help us understand how visitors
                                            interact with our website.
                                        </p>
                                    </div>
                                    <div className="border-l-2 border-primary/30 pl-6">
                                        <h3 className="mb-2 font-heading text-xl font-bold text-white uppercase">
                                            Preference Cookies
                                        </h3>
                                        <p className="text-muted-foreground">
                                            Remember your settings and
                                            preferences for a better experience.
                                        </p>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <h2 className="mb-4 border-l-4 border-primary pl-4 font-heading text-3xl font-bold text-white uppercase italic">
                                    Managing Cookies
                                </h2>
                                <p className="leading-relaxed text-muted-foreground">
                                    You can control and/or delete cookies as you
                                    wish. You can delete all cookies that are
                                    already on your computer and you can set
                                    most browsers to prevent them from being
                                    placed. However, if you do this, you may
                                    have to manually adjust some preferences
                                    every time you visit our site.
                                </p>
                            </section>

                            <section className="border-t border-white/10 pt-8">
                                <p className="text-sm text-muted-foreground italic">
                                    Last updated:{' '}
                                    {new Date().toLocaleDateString('en-GB', {
                                        day: 'numeric',
                                        month: 'long',
                                        year: 'numeric',
                                    })}
                                </p>
                            </section>
                        </div>
                    </motion.div>
                </div>
            </div>
        </LandingLayout>
    );
}
