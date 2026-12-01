import { Link } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    Calendar,
    Check,
    Clock,
    Share2,
    Tag,
} from 'lucide-react';
import type { ReactElement, ReactNode } from 'react';
import { isValidElement, useMemo, useState } from 'react';
import type { Components } from 'react-markdown';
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

/**
 * Extract plain text from React children to detect numeric table cells for tabular right alignment.
 *
 * @param children React node tree inside a table cell
 */
function extractCellText(children: ReactNode): string {
    if (typeof children === 'string' || typeof children === 'number') {
        return String(children).trim();
    }

    if (Array.isArray(children)) {
        return children.map(extractCellText).join('').trim();
    }

    if (isValidElement<{ children?: ReactNode }>(children)) {
        return extractCellText(children.props.children);
    }

    return '';
}

/**
 * Determine whether a cell value represents a numeric figure, gap, or dash placeholder.
 *
 * @param text Trimmed cell text
 */
function isNumericCell(text: string): boolean {
    if (text === '' || text === '—' || text === '-') {
        return false;
    }

    return /^[+-]?\d+(?:[.,]\d+)?%?$/.test(text);
}

/**
 * Estimate reading time in minutes from raw markdown content.
 *
 * @param markdown Raw article markdown
 */
function estimateReadingMinutes(markdown: string): number {
    const plain = markdown
        .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/[#>*_`|-]/g, ' ')
        .trim();

    if (plain === '') {
        return 1;
    }

    const words = plain.split(/\s+/).length;

    return Math.max(1, Math.round(words / 220));
}

/**
 * Single Paddock Pass editorial article page with motorsport prose and table styling.
 *
 * @param props Inertia blog post, SEO metadata, and optional JSON-LD schema
 */
export default function BlogPost({
    post,
    meta,
    schema,
}: BlogPostProps): ReactElement {
    const [copied, setCopied] = useState(false);

    const seoDescription =
        meta?.description ??
        post.excerpt ??
        post.content.replace(/<[^>]*>?/gm, '').substring(0, 160) + '...';

    const coverAlt = meta?.image_alt ?? post.title;
    const coverCredit = meta?.image_credit ?? null;

    const readingMinutes = useMemo(
        () => estimateReadingMinutes(post.content),
        [post.content],
    );

    const handleShare = async (): Promise<void> => {
        const shareUrl =
            typeof window !== 'undefined' ? window.location.href : '';

        if (typeof navigator !== 'undefined' && navigator.share) {
            try {
                await navigator.share({
                    title: post.title,
                    text: post.excerpt ?? undefined,
                    url: shareUrl,
                });

                return;
            } catch {
                // Fall back to copying the URL if native share is dismissed or unavailable.
            }
        }

        if (typeof navigator !== 'undefined' && navigator.clipboard) {
            try {
                await navigator.clipboard.writeText(shareUrl);
                setCopied(true);
                window.setTimeout(() => setCopied(false), 2400);
            } catch {
                // Ignore clipboard denial in restricted environments.
            }
        }
    };

    const markdownComponents: Components = {
        img: ({ src, alt, title }) => {
            if (!src) {
                return null;
            }

            return (
                <figure className="my-10 overflow-hidden border border-white/10 bg-zinc-900/60 shadow-2xl">
                    <img
                        src={src}
                        alt={alt ?? ''}
                        loading="lazy"
                        className="block h-auto w-full object-cover"
                    />
                    {title ? (
                        <figcaption className="border-t border-white/10 bg-zinc-950/90 px-4 py-3 text-xs leading-relaxed text-zinc-400 sm:px-5 sm:text-sm">
                            {title}
                        </figcaption>
                    ) : null}
                </figure>
            );
        },
        p: ({ node, children, ...props }) => {
            const firstChild = node?.children?.[0];
            if (
                node?.children?.length === 1 &&
                firstChild &&
                firstChild.type === 'element' &&
                firstChild.tagName === 'img'
            ) {
                return <>{children}</>;
            }

            return (
                <p
                    className="mb-6 text-[1.0625rem] leading-[1.82] text-zinc-300 sm:text-lg"
                    {...props}
                >
                    {children}
                </p>
            );
        },
        h2: ({ children, ...props }) => (
            <h2
                className="mt-14 mb-5 scroll-mt-28 border-b border-white/10 pb-3 font-heading text-2xl leading-tight font-black tracking-tight text-white uppercase italic sm:text-3xl"
                {...props}
            >
                <span className="inline-flex items-start gap-3">
                    <span
                        aria-hidden="true"
                        className="mt-1.5 h-5 w-1.5 shrink-0 -skew-x-12 bg-sky-400 sm:mt-2"
                    />
                    <span>{children}</span>
                </span>
            </h2>
        ),
        h3: ({ children, ...props }) => (
            <h3
                className="mt-10 mb-3.5 scroll-mt-28 font-heading text-lg font-bold tracking-wider text-sky-300 uppercase sm:text-xl"
                {...props}
            >
                {children}
            </h3>
        ),
        h4: ({ children, ...props }) => (
            <h4
                className="mt-8 mb-3 font-heading text-base font-bold tracking-wider text-zinc-100 uppercase"
                {...props}
            >
                {children}
            </h4>
        ),
        a: ({ href, children, ...props }) => {
            const isExternal =
                typeof href === 'string' && /^https?:\/\//i.test(href);

            return (
                <a
                    href={href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="font-semibold text-sky-300 underline decoration-sky-400/40 underline-offset-4 transition-colors hover:text-white hover:decoration-sky-300"
                    {...props}
                >
                    {children}
                </a>
            );
        },
        strong: ({ children, ...props }) => (
            <strong className="font-semibold text-white" {...props}>
                {children}
            </strong>
        ),
        em: ({ children, ...props }) => (
            <em className="text-zinc-200 italic" {...props}>
                {children}
            </em>
        ),
        blockquote: ({ children, ...props }) => (
            <blockquote
                className="relative my-10 border-l-4 border-sky-400 bg-[#0b1120] px-6 py-5 shadow-lg sm:px-8 sm:py-6 [&_p]:mb-3 [&_p]:text-lg [&_p]:leading-relaxed [&_p]:text-zinc-100 [&_p]:italic sm:[&_p]:text-xl [&_p:last-child]:mb-0"
                {...props}
            >
                {children}
            </blockquote>
        ),
        ul: ({ children, ...props }) => (
            <ul
                className="my-6 list-disc space-y-2.5 pl-6 text-[1.0625rem] leading-[1.75] text-zinc-300 marker:text-sky-400 sm:text-lg"
                {...props}
            >
                {children}
            </ul>
        ),
        ol: ({ children, ...props }) => (
            <ol
                className="my-6 list-decimal space-y-2.5 pl-6 text-[1.0625rem] leading-[1.75] text-zinc-300 marker:font-mono marker:text-sky-400 sm:text-lg"
                {...props}
            >
                {children}
            </ol>
        ),
        li: ({ children, ...props }) => (
            <li className="pl-1.5" {...props}>
                {children}
            </li>
        ),
        hr: ({ ...props }) => (
            <hr
                className="my-12 border-0 border-t border-white/10"
                {...props}
            />
        ),
        code: ({ children, ...props }) => (
            <code
                className="border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-sm text-sky-200"
                {...props}
            >
                {children}
            </code>
        ),
        pre: ({ children, ...props }) => (
            <pre
                className="my-8 overflow-x-auto border border-white/10 bg-[#070b14] p-4 font-mono text-sm leading-relaxed text-zinc-200"
                {...props}
            >
                {children}
            </pre>
        ),
        table: ({ children, ...props }) => (
            <div className="my-10 overflow-hidden border border-white/10 bg-[#070b14] shadow-2xl">
                <div className="h-0.5 bg-linear-to-r from-primary via-sky-400/80 to-transparent" />
                <div className="overflow-x-auto">
                    <table
                        className="w-full border-collapse text-left text-xs sm:text-sm md:text-[0.95rem]"
                        {...props}
                    >
                        {children}
                    </table>
                </div>
            </div>
        ),
        thead: ({ children, ...props }) => (
            <thead
                className="border-b border-white/15 bg-zinc-900/90"
                {...props}
            >
                {children}
            </thead>
        ),
        tbody: ({ children, ...props }) => (
            <tbody className="divide-y divide-white/10" {...props}>
                {children}
            </tbody>
        ),
        tr: ({ children, ...props }) => (
            <tr
                className="transition-colors even:bg-white/[0.025] hover:bg-sky-500/[0.07] [tbody_&:has(strong)]:bg-primary/15"
                {...props}
            >
                {children}
            </tr>
        ),
        th: ({ children, style, ...props }) => {
            const alignClass =
                style?.textAlign === 'right'
                    ? 'text-right'
                    : style?.textAlign === 'center'
                      ? 'text-center'
                      : 'text-left';

            return (
                <th
                    style={style}
                    className={`px-2 py-3 font-heading text-[10px] font-bold tracking-[0.14em] whitespace-nowrap text-sky-300 uppercase sm:px-4 sm:py-3.5 sm:text-xs sm:tracking-[0.2em] ${alignClass}`}
                    {...props}
                >
                    {children}
                </th>
            );
        },
        td: ({ children, style, ...props }) => {
            const text = extractCellText(children);
            const numeric = isNumericCell(text);
            const alignClass =
                style?.textAlign === 'right'
                    ? 'text-right font-mono'
                    : style?.textAlign === 'center'
                      ? 'text-center'
                      : !style?.textAlign && numeric
                        ? 'text-right font-mono'
                        : 'text-left';

            return (
                <td
                    style={style}
                    className={`px-2 py-2.5 align-middle whitespace-nowrap text-zinc-200 tabular-nums sm:px-4 sm:py-3.5 sm:whitespace-normal ${alignClass}`}
                    {...props}
                >
                    {children}
                </td>
            );
        },
    };

    return (
        <LandingLayout
            title={meta?.title ?? post.title}
            description={seoDescription}
            image={meta?.image ?? post.image_path ?? undefined}
            type="article"
            schema={schema ?? undefined}
        >
            <header className="relative overflow-hidden border-b border-white/10 bg-[#070b14] pt-28 pb-12 md:pt-36 md:pb-16">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.16),transparent_62%)]" />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#80808010_1px,transparent_1px),linear-gradient(to_bottom,#80808010_1px,transparent_1px)] bg-size-[28px_28px]" />

                <div className="relative z-10 container mx-auto max-w-5xl px-4 sm:px-6">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 font-heading text-xs font-bold tracking-[0.22em] text-zinc-400 uppercase transition-colors hover:text-sky-300"
                    >
                        <ArrowLeft className="h-3.5 w-3.5" /> Back to Paddock
                        Pass
                    </Link>

                    <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
                        {post.category && (
                            <Link
                                href={`/blog/category/${post.category.slug}`}
                                className="inline-flex -skew-x-12 items-center bg-primary px-3 py-1 font-heading text-xs font-bold tracking-widest text-white uppercase ring-1 ring-white/15 transition-colors hover:bg-blue-700"
                            >
                                <span className="skew-x-12">
                                    {post.category.name}
                                </span>
                            </Link>
                        )}

                        <span className="inline-flex items-center gap-1.5 font-heading text-xs font-bold tracking-[0.22em] text-sky-300 uppercase">
                            <Calendar className="h-3.5 w-3.5 text-sky-400" />
                            <time>{post.published_at}</time>
                        </span>

                        <span
                            aria-hidden="true"
                            className="hidden h-1 w-1 rounded-full bg-zinc-600 sm:inline-block"
                        />

                        <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-zinc-400 uppercase">
                            <Clock className="h-3.5 w-3.5 text-zinc-500" />
                            <span>{readingMinutes} min read</span>
                        </span>
                    </div>

                    <h1 className="mt-5 max-w-4xl font-heading text-3xl leading-[1.02] font-black tracking-tight text-white uppercase italic sm:text-5xl lg:text-6xl">
                        {post.title}
                    </h1>

                    {post.excerpt && (
                        <p className="mt-5 max-w-3xl border-l-2 border-sky-400 pl-4 text-base leading-relaxed text-zinc-300 sm:text-xl">
                            {post.excerpt}
                        </p>
                    )}

                    {post.video_url ? (
                        <div className="mt-8 overflow-hidden border border-white/10 bg-black shadow-2xl md:mt-10">
                            <div className="aspect-video w-full">
                                <iframe
                                    src={post.video_url
                                        .replace('watch?v=', 'embed/')
                                        .replace(
                                            'youtu.be/',
                                            'youtube.com/embed/',
                                        )}
                                    className="h-full w-full"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    title={post.title}
                                />
                            </div>
                        </div>
                    ) : post.image_path ? (
                        <figure className="mt-8 overflow-hidden border border-white/10 bg-black shadow-2xl md:mt-10">
                            <div className="aspect-[16/9] w-full overflow-hidden bg-zinc-950">
                                <img
                                    src={post.image_path}
                                    alt={coverAlt}
                                    fetchPriority="high"
                                    className="h-full w-full object-cover object-center"
                                />
                            </div>
                            {coverCredit ? (
                                <figcaption className="border-t border-white/10 bg-zinc-950/95 px-4 py-2.5 text-xs tracking-wider text-zinc-400 sm:px-5">
                                    {coverCredit}
                                </figcaption>
                            ) : null}
                        </figure>
                    ) : null}
                </div>
            </header>

            <article className="bg-zinc-950 py-12 md:py-16">
                <div className="container mx-auto max-w-3xl px-4 sm:px-6">
                    <div className="min-w-0">
                        <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={markdownComponents}
                        >
                            {post.content}
                        </ReactMarkdown>
                    </div>

                    {post.tags.length > 0 && (
                        <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-white/10 pt-8">
                            <span className="mr-1 font-heading text-xs font-bold tracking-[0.22em] text-zinc-500 uppercase">
                                Filed under
                            </span>
                            {post.tags.map((tag) => (
                                <Link
                                    key={tag.slug}
                                    href={`/blog/tag/${tag.slug}`}
                                    className="inline-flex items-center gap-1.5 border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-semibold tracking-wider text-zinc-300 uppercase transition-colors hover:border-sky-400/50 hover:bg-sky-500/10 hover:text-white"
                                >
                                    <Tag className="h-3 w-3 text-sky-400" />
                                    <span>{tag.name}</span>
                                </Link>
                            ))}
                        </div>
                    )}

                    <div className="mt-10 flex flex-col gap-5 border border-white/10 bg-[#070b14] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                        <div className="max-w-md">
                            <p className="font-heading text-xs font-bold tracking-[0.26em] text-sky-300 uppercase">
                                Paddock Pass Dispatch
                            </p>
                            <h3 className="mt-1.5 font-heading text-xl font-black text-white uppercase italic sm:text-2xl">
                                Follow the 2027 title defence
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                                Race reports, workshop updates from Stone, and
                                2027 ticket alerts direct from Jenkins
                                Motorsports.
                            </p>
                        </div>
                        <Button
                            className="shrink-0 -skew-x-12 rounded-none bg-primary px-6 py-5 font-heading text-sm font-black tracking-widest text-white uppercase italic hover:bg-blue-700"
                            asChild
                        >
                            <Link href="/contact">
                                <span className="flex skew-x-12 items-center gap-2">
                                    Get in Touch{' '}
                                    <ArrowRight className="h-4 w-4" />
                                </span>
                            </Link>
                        </Button>
                    </div>

                    <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-8">
                        <Link
                            href="/blog"
                            className="inline-flex items-center gap-2 font-heading text-sm font-bold tracking-widest text-zinc-200 uppercase italic transition-colors hover:text-sky-300"
                        >
                            <ArrowLeft className="h-4 w-4" /> More from Paddock
                            Pass
                        </Link>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={handleShare}
                            className="gap-2 rounded-none border-white/20 bg-white/[0.03] text-xs font-bold tracking-wider text-zinc-200 uppercase hover:border-sky-400/60 hover:bg-sky-500/10 hover:text-white"
                        >
                            {copied ? (
                                <>
                                    <Check className="h-3.5 w-3.5 text-sky-400" />
                                    <span>Link copied</span>
                                </>
                            ) : (
                                <>
                                    <Share2 className="h-3.5 w-3.5" />
                                    <span>Share</span>
                                </>
                            )}
                        </Button>
                    </div>
                </div>
            </article>
        </LandingLayout>
    );
}
