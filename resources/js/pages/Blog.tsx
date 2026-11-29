import type { PageProps } from '@inertiajs/core';
import { Link, usePage } from '@inertiajs/react';
import { Calendar, Construction, X } from 'lucide-react';
import LandingLayout from '@/layouts/LandingLayout';

interface Post {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    image_path: string | null;
    published_at: string;
    category: { name: string; slug: string } | null;
    tags: { name: string; slug: string }[];
}

interface Filter {
    type: 'Category' | 'Tag';
    name: string;
}

type BlogPageProps = PageProps & {
    appUrl: string;
    posts: Post[];
    filter?: Filter;
};

export default function Blog({
    posts,
    filter,
}: {
    posts: Post[];
    filter?: Filter;
}) {
    const { appUrl } = usePage<BlogPageProps>().props;

    const seoDescription = filter
        ? `Explore all Paddock Pass articles categorized under ${filter.name}. Get exclusive insights into Jenkins Motorsports.`
        : 'Direct from the paddock. Exclusive stories, technical updates, and championship race reports from Jenkins Motorsports.';

    const blogSchema = {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'Jenkins Motorsports Paddock Pass',
        description:
            'Exclusive stories, technical updates, and championship race reports from Jenkins Motorsports.',
        publisher: {
            '@type': 'Organization',
            name: 'Jenkins Motorsports',
            logo: {
                '@type': 'ImageObject',
                url: `${appUrl}/images/Jenkins_logo_with_text_color_white.png`,
            },
        },
    };

    return (
        <LandingLayout
            title={filter ? `${filter.name}` : 'Paddock Pass'}
            description={seoDescription}
            image="/images/dave_taking_picture_with_truck.jpg"
            schema={blogSchema}
        >
            <div className="overflow-hidden bg-black pt-32 pb-12 md:pt-48 md:pb-24">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]" />
                <div className="absolute inset-0 bg-primary/5 mix-blend-overlay" />

                <div className="relative z-10 container mx-auto px-4 text-center md:px-6">
                    <span className="mb-4 block font-heading font-bold tracking-widest text-primary uppercase">
                        Behind the Scenes
                    </span>
                    <h1 className="mb-6 font-heading text-5xl font-black text-white uppercase italic md:text-7xl">
                        Paddock{' '}
                        <span className="bg-linear-to-r from-primary to-destructive bg-clip-text text-transparent">
                            Pass
                        </span>
                    </h1>
                    {filter && (
                        <div className="mt-8 flex items-center justify-center gap-4">
                            <div className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-secondary px-4 py-2 font-bold text-white uppercase italic">
                                <span>
                                    {filter.type}: {filter.name}
                                </span>
                                <Link
                                    href="/blog"
                                    className="transition-colors hover:text-primary"
                                >
                                    <X className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="container mx-auto min-h-[50vh] px-4 py-12 md:px-6">
                {posts.length > 0 ? (
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {posts.map((post) => (
                            <Link
                                key={post.id}
                                href={`/blog/${post.slug}`}
                                className="group flex h-full flex-col overflow-hidden border border-white/10 bg-secondary/20 transition-all hover:border-primary/50"
                            >
                                <div className="relative aspect-video shrink-0 overflow-hidden bg-black/50">
                                    {post.image_path ? (
                                        <img
                                            src={
                                                post.image_path.startsWith(
                                                    '/',
                                                ) ||
                                                post.image_path.startsWith(
                                                    'http',
                                                )
                                                    ? post.image_path
                                                    : `/storage/${post.image_path}`
                                            }
                                            alt={post.title}
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                                            <Construction className="h-12 w-12 opacity-20" />
                                        </div>
                                    )}
                                    <div className="absolute inset-0 flex items-end bg-linear-to-t from-black/80 to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                                        <span className="text-sm font-bold tracking-wider text-primary uppercase">
                                            Read Article
                                        </span>
                                    </div>
                                    {post.category && (
                                        <div className="absolute top-4 left-4 border-l-2 border-primary bg-black/80 px-2 py-1 text-xs font-bold text-white uppercase">
                                            {post.category.name}
                                        </div>
                                    )}
                                </div>
                                <div className="flex grow flex-col p-6">
                                    <div className="mb-3 flex items-center gap-2 font-heading text-xs font-bold text-primary uppercase">
                                        <Calendar className="h-4 w-4" />{' '}
                                        {post.published_at}
                                    </div>
                                    <h2 className="mb-3 line-clamp-2 font-heading text-2xl font-bold text-white uppercase italic transition-colors group-hover:text-primary">
                                        {post.title}
                                    </h2>
                                    <p className="mb-4 line-clamp-3 grow text-sm text-muted-foreground">
                                        {post.excerpt}
                                    </p>
                                    <div className="mt-auto flex flex-wrap gap-2">
                                        {post.tags.map((tag) => (
                                            <span
                                                key={tag.slug}
                                                className="rounded-sm bg-white/5 px-2 py-1 text-[10px] font-bold text-muted-foreground uppercase"
                                            >
                                                #{tag.name}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="mt-4 h-px w-full bg-white/10 transition-colors group-hover:bg-primary/30" />
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-24 text-center">
                        <Construction className="mb-6 h-24 w-24 animate-pulse text-primary" />
                        <h2 className="mb-4 font-heading text-3xl font-bold text-white uppercase">
                            No Posts Yet
                        </h2>
                        <p className="max-w-md text-muted-foreground">
                            The team is busy in the workshop. Check back soon
                            for the latest updates from the track.
                        </p>
                    </div>
                )}
            </div>
        </LandingLayout>
    );
}
