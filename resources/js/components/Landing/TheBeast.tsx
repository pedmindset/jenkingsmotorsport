import { motion } from 'framer-motion';
import { Anchor, Gauge, Settings } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function TheBeast() {
    return (
        <section
            id="the-beast"
            className="relative overflow-hidden bg-background py-24"
        >
            {/* Tech Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

            <div className="relative z-10 container mx-auto px-4 md:px-6">
                <div className="mx-auto mb-16 max-w-3xl text-center">
                    <span className="mb-2 block font-heading font-bold tracking-widest text-primary uppercase">
                        Technical Masterclass
                    </span>
                    <h2 className="mb-6 font-heading text-5xl font-black text-white uppercase italic md:text-6xl">
                        The #69{' '}
                        <span className="text-stroke-primary bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent">
                            MAN TGX
                        </span>
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Where 5.5 tonnes meets 100 MPH. A mechanical symphony
                        tuned for explosive torque and precision handling.
                    </p>
                </div>

                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
                    {/* Visual / Blueprint Area */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="group relative min-h-[400px] overflow-hidden rounded-sm border-4 border-white/10 shadow-2xl"
                    >
                        <div className="absolute inset-0 z-10 bg-primary/20 mix-blend-overlay" />
                        <img
                            src="/images/dave_truck_on_racing_tracks_as_first_2.jpg"
                            alt="The MAN TGX 12000"
                            className="h-full w-full transform object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute right-0 bottom-0 left-0 z-20 bg-gradient-to-t from-black via-black/80 to-transparent p-8">
                            <span className="mb-1 block font-heading text-xl font-bold text-white uppercase">
                                Chassis #69
                            </span>
                            <span className="font-heading text-sm font-bold tracking-widest text-primary uppercase">
                                Race Spec MAN TGX
                            </span>
                        </div>
                    </motion.div>

                    {/* Technical Specs Tabs */}
                    <div className="w-full">
                        <Tabs defaultValue="engine" className="w-full">
                            <TabsList className="mb-8 grid h-auto w-full grid-cols-3 border border-border bg-secondary/50 p-1">
                                <TabsTrigger
                                    value="engine"
                                    className="skew-x-[-6deg] rounded-sm py-3 font-heading font-bold uppercase italic transition-all data-[state=active]:bg-primary data-[state=active]:text-white"
                                >
                                    <span className="skew-x-[6deg]">Power</span>
                                </TabsTrigger>
                                <TabsTrigger
                                    value="brakes"
                                    className="skew-x-[-6deg] rounded-sm py-3 font-heading font-bold uppercase italic transition-all data-[state=active]:bg-destructive data-[state=active]:text-white"
                                >
                                    <span className="skew-x-[6deg]">
                                        Stopping
                                    </span>
                                </TabsTrigger>
                                <TabsTrigger
                                    value="chassis"
                                    className="skew-x-[-6deg] rounded-sm py-3 font-heading font-bold uppercase italic transition-all data-[state=active]:bg-white data-[state=active]:text-black"
                                >
                                    <span className="skew-x-[6deg]">
                                        Structure
                                    </span>
                                </TabsTrigger>
                            </TabsList>

                            <TabsContent value="engine">
                                <Card className="border-primary/20 bg-secondary/40 backdrop-blur">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-3 font-heading text-3xl font-bold text-primary uppercase italic">
                                            <Gauge className="h-8 w-8" />
                                            12-Litre MAN Turbo
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <p className="text-muted-foreground">
                                            At the heart lies a beast. Tuned not
                                            for efficiency, but for explosive
                                            torque.
                                        </p>
                                        <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                                            <li className="border-l-2 border-primary bg-background/50 p-4">
                                                <span className="block text-xs text-muted-foreground uppercase">
                                                    Output
                                                </span>
                                                <span className="font-heading text-2xl font-bold text-white">
                                                    1,200 BHP
                                                </span>
                                            </li>
                                            <li className="border-l-2 border-primary bg-background/50 p-4">
                                                <span className="block text-xs text-muted-foreground uppercase">
                                                    Torque
                                                </span>
                                                <span className="font-heading text-2xl font-bold text-white">
                                                    5,500 Nm
                                                </span>
                                            </li>
                                            <li className="border-l-2 border-primary bg-background/50 p-4">
                                                <span className="block text-xs text-muted-foreground uppercase">
                                                    Acceleration
                                                </span>
                                                <span className="font-heading text-xl font-bold text-white">
                                                    0-100 &gt; 911
                                                </span>
                                            </li>
                                            <li className="border-l-2 border-primary bg-background/50 p-4">
                                                <span className="block text-xs text-muted-foreground uppercase">
                                                    Weight
                                                </span>
                                                <span className="font-heading text-2xl font-bold text-white">
                                                    5.5 Tonnes
                                                </span>
                                            </li>
                                        </ul>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="brakes">
                                <Card className="border-destructive/20 bg-secondary/40 backdrop-blur">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-3 font-heading text-3xl font-bold text-destructive uppercase italic">
                                            <Anchor className="h-8 w-8" />
                                            Water-Cooled Systems
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <p className="text-muted-foreground">
                                            Stopping 5,500kg at 100mph generates
                                            immense heat. We use active water
                                            injection.
                                        </p>
                                        <ul className="mt-4 space-y-3">
                                            <li className="flex items-start gap-3">
                                                <span className="mt-2 h-2 w-2 rounded-full bg-destructive" />
                                                <span className="text-foreground">
                                                    Massive reservoirs pump
                                                    water directly onto discs.
                                                </span>
                                            </li>
                                            <li className="flex items-start gap-3">
                                                <span className="mt-2 h-2 w-2 rounded-full bg-destructive" />
                                                <span className="text-foreground">
                                                    Prevents 'brake fade' during
                                                    high-load corners.
                                                </span>
                                            </li>
                                            <li className="flex items-start gap-3">
                                                <span className="mt-2 h-2 w-2 rounded-full bg-destructive" />
                                                <span className="text-foreground">
                                                    Critical for circuits like
                                                    Snetterton.
                                                </span>
                                            </li>
                                        </ul>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="chassis">
                                <Card className="border-white/20 bg-secondary/40 backdrop-blur">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-3 font-heading text-3xl font-bold text-white uppercase italic">
                                            <Settings className="h-8 w-8" />
                                            FIA Safety Cell
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <p className="text-muted-foreground">
                                            A stripped-back, FIA-spec cockpit
                                            designed for driver survival and
                                            control.
                                        </p>
                                        <ul className="mt-4 grid grid-cols-1 gap-4">
                                            <li className="rounded border border-border bg-background/50 p-4">
                                                <strong className="mb-1 block text-white">
                                                    Complex Roll Cage
                                                </strong>
                                                <span className="text-sm text-muted-foreground">
                                                    Full structural rigidity and
                                                    driver protection.
                                                </span>
                                            </li>
                                            <li className="rounded border border-border bg-background/50 p-4">
                                                <strong className="mb-1 block text-white">
                                                    ZF Racing Gearbox
                                                </strong>
                                                <span className="text-sm text-muted-foreground">
                                                    Handling violent shifts to
                                                    keep turbo in power band.
                                                </span>
                                            </li>
                                        </ul>
                                    </CardContent>
                                </Card>
                            </TabsContent>
                        </Tabs>
                    </div>
                </div>
            </div>
        </section>
    );
}
