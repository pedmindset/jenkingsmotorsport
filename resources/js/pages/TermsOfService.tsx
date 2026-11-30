import { Head } from '@inertiajs/react';
import LandingLayout from '@/layouts/LandingLayout';

export default function TermsOfService() {
    return (
        <LandingLayout
            title="Terms of Service"
            description="Jenkins Motorsports Terms of Service. Read the rules and regulations for using our website."
        >
            <Head title="Terms of Service" />
            <div className="container mx-auto px-4 pt-32 pb-24 md:px-6">
                <h1 className="mb-8 font-heading text-4xl font-black text-white uppercase italic md:text-5xl">
                    Terms of Service
                </h1>
                <div className="prose prose-invert max-w-none text-muted-foreground">
                    <p className="mb-4">
                        Last Updated: {new Date().toLocaleDateString()}
                    </p>
                    <p>
                        These terms and conditions outline the rules and
                        regulations for the use of the Jenkins Motorsports
                        website.
                    </p>
                    {/* Add more terms content here */}
                    <h2 className="mt-8 mb-4 text-2xl font-bold text-white">
                        Acceptance of Terms
                    </h2>
                    <p>
                        By accessing this website we assume you accept these
                        terms and conditions. Do not continue to use Jenkins
                        Motorsports if you do not agree to take all of the terms
                        and conditions stated on this page.
                    </p>
                    <h2 className="mt-8 mb-4 text-2xl font-bold text-white">
                        License
                    </h2>
                    <p>
                        Unless otherwise stated, Jenkins Motorsports and/or its
                        licensors own the intellectual property rights for all
                        material on Jenkins Motorsports. All intellectual
                        property rights are reserved.
                    </p>
                </div>
            </div>
        </LandingLayout>
    );
}
