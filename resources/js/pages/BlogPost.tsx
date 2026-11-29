import { Link } from '@inertiajs/react';
import { ArrowLeft, Calendar, Share2, Tag } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Button } from '@/components/ui/button';
import LandingLayout from '@/layouts/LandingLayout';

interface BlogPostProps {
    post: {
        id: number;
        title: string;
        slug: string;
        content: string;
        excerpt?: string | null;
        image_path: string | null;
        video_url: string | null;
        published_at: string;
        category: { name: string; slug: string } | null;
        tags: { name: string; slug: string }[];
    };
    meta?: {
        title?: string;
        description?: string;
        image?: string;
        image_alt?: string | null;
        image_credit?: string | null;
    };
    schema?: object | null;
}

export default function BlogPost({ post, meta, schema }: BlogPostProps) {
    const seoDescription =
        meta?.description ??
        post.excerpt ??
        post.content.replace(/<[^>]*>?/gm, '').substring(0, 160) + '...';

    const coverAlt = meta?.image_alt ?? post.title;
    const coverCredit = meta?.image_credit ?? null;

    const ImageRenderer = ({
        src,
        alt,
        title,
    }: {
        src?: string;
        alt?: string;
        title?: string;
    }) => {
        if (!src) return null;

        let className = 'rounded-lg shadow-xl';

        // Logic to apply specific styles based on the image source or context
        // This matches the "AI CODER INSTRUCTIONS" mapping
        if (src.includes('team_working_on_truck')) {
            className =
                'w-full md:w-2/5 md:float-right md:ml-8 mb-6 rounded-lg shadow-xl border border-white/10';
        } else if (src.includes('multiple_trucks_on_racing_tracks_2')) {
            className =
                'w-full rounded-lg shadow-2xl my-12 border-4 border-white/10';
        } else {
            // Default / Hero style
            className = 'w-full rounded-lg shadow-xl border border-white/10';
        }

        return (
            <figure className="clear-both my-8 block md:clear-none">
                <img src={src} alt={alt} className={className} />
                {title ? (
                    <figcaption className="mt-3 text-sm text-muted-foreground italic">
                        {title}
                    </figcaption>
                ) : null}
            </figure>
        );
    };

    return (
        <LandingLayout
            title={meta?.title ?? post.title}
            description={seoDescription}
            image={meta?.image ?? post.image_path ?? undefined}
            type="article"
            schema={schema ?? undefined}
        >
            <div className="relative bg-black pt-32 pb-12 md:pt-48 md:pb-20">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]" />

                <div className="relative z-10 container mx-auto px-4 md:px-6">
                    <Link
                        href="/blog"
                        className="mb-8 inline-flex items-center text-sm font-bold tracking-wider text-muted-foreground uppercase transition-colors hover:text-primary"
                    >
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Paddock
                        Pass
                    </Link>

                    <div className="mb-4 flex flex-wrap items-center gap-4">
                        {post.category && (
                            <Link
                                href={`/blog/category/${post.category.slug}`}
                                className="-skew-x-12 bg-primary px-3 py-1 text-xs font-bold text-white uppercase transition-colors hover:bg-primary/80"
                            >
                                <span className="skew-x-12">
                                    {post.category.name}
                                </span>
                            </Link>
                        )}
                        <div className="flex items-center gap-2 font-heading text-sm font-bold tracking-widest text-primary uppercase">
                            <span className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />{' '}
                                {post.published_at}
                            </span>
                        </div>
                    </div>

                    <h1 className="mb-8 max-w-4xl font-heading text-4xl leading-tight font-black text-white uppercase italic md:text-6xl lg:text-7xl">
                        {post.title}
                    </h1>
                </div>
            </div>

            <article className="container mx-auto px-4 py-12 md:px-6">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                    <div className="lg:col-span-8">
                        {post.video_url ? (
                            <div className="group relative mb-12 aspect-video -skew-x-2 overflow-hidden border-4 border-white/10 bg-black shadow-2xl">
                                <iframe
                                    src={post.video_url
                                        .replace('watch?v=', 'embed/')
                                        .replace(
                                            'youtu.be/',
                                            'youtube.com/embed/',
                                        )}
                                    className="h-full w-full scale-[1.02] skew-x-2"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    title="Video"
                                />
                            </div>
                        ) : post.image_path ? (
                            <figure className="mb-12">
                                <div className="-skew-x-2 overflow-hidden border-4 border-white/10 shadow-2xl">
                                    <img
                                        src={post.image_path}
                                        alt={coverAlt}
                                        className="h-full w-full scale-[1.02] skew-x-2 object-cover"
                                    />
                                </div>
                                {coverCredit ? (
                                    <figcaption className="mt-3 text-sm text-muted-foreground italic">
                                        {coverCredit}
                                    </figcaption>
                                ) : null}
                            </figure>
                        ) : null}

                        <div className="prose prose-invert prose-lg max-w-none text-muted-foreground">
                            <ReactMarkdown
                                remarkPlugins={[remarkGfm]}
                                components={{
                                    img: ImageRenderer,
                                    h2: ({ ...props }) => (
                                        <h2
                                            className="mt-12 mb-6 font-heading text-3xl font-black text-white uppercase italic"
                                            {...props}
                                        />
                                    ),
                                    h3: ({ ...props }) => (
                                        <h3
                                            className="mt-8 mb-4 font-heading text-xl font-bold text-primary uppercase"
                                            {...props}
                                        />
                                    ),
                                    blockquote: ({ ...props }) => (
                                        <blockquote
                                            className="my-8 rounded-r-lg border-l-4 border-primary bg-white/5 p-6 py-2 pl-6 text-xl text-white italic"
                                            {...props}
                                        />
                                    ),
                                    p: ({ ...props }) => (
                                        <p
                                            className="mb-6 leading-relaxed"
                                            {...props}
                                        />
                                    ),
                                    a: ({ ...props }) => (
                                        <a
                                            className="font-bold text-primary hover:underline"
                                            {...props}
                                        />
                                    ),
                                    strong: ({ ...props }) => (
                                        <strong
                                            className="font-bold text-white"
                                            {...props}
                                        />
                                    ),
                                }}
                            >
                                {post.content}
                            </ReactMarkdown>
                        </div>

                        {post.tags.length > 0 && (
                            <div className="mt-8 flex flex-wrap gap-2">
                                {post.tags.map((tag) => (
                                    <Link
                                        key={tag.slug}
                                        href={`/blog/tag/${tag.slug}`}
                                        className="inline-flex items-center gap-1 border border-white/10 bg-secondary/30 px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-white"
                                    >
                                        <Tag className="h-3 w-3" /> {tag.name}
                                    </Link>
                                ))}
                            </div>
                        )}

                        <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-8">
                            <Link
                                href="/blog"
                                className="font-bold text-white uppercase italic transition-colors hover:text-primary"
                            >
                                &larr; More News
                            </Link>
                            {/* Simple Share Button Placeholder */}
                            <Button
                                variant="outline"
                                size="sm"
                                className="gap-2"
                            >
                                <Share2 className="h-4 w-4" /> Share
                            </Button>
                        </div>
                    </div>

                    <div className="space-y-8 lg:col-span-4">
                        {/* Sidebar */}
                        <div className="sticky top-24 rounded-lg border border-white/10 bg-secondary/20 p-8">
                            <h3 className="mb-4 font-heading text-xl font-bold text-white uppercase italic">
                                Newsletter
                            </h3>
                            <p className="mb-4 text-sm text-muted-foreground">
                                Get the latest Jenkins Motorsports news
                                delivered straight to your inbox.
                            </p>
                            <Button
                                className="w-full bg-primary font-bold uppercase italic"
                                asChild
                            >
                                <Link href="/contact">Subscribe</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </article>
        </LandingLayout>
    );
}
