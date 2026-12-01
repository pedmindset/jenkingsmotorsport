<?php

namespace App\Http\Controllers;

use App\Models\BlogPost;
use App\Models\Category;
use App\Models\Tag;
use App\Support\PublicMediaUrl;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Public Paddock Pass blog listing and single-post pages.
 */
class BlogController extends Controller
{
    /**
     * Render the published blog index.
     */
    public function index(): Response
    {
        return Inertia::render('Blog', [
            'posts' => BlogPost::with(['category', 'tags'])
                ->whereNotNull('published_at')
                ->where('published_at', '<=', now())
                ->orderBy('published_at', 'desc')
                ->get()
                ->map(fn ($post) => $this->transformPost($post)),
            'meta' => [
                'title' => 'Paddock Pass',
                'description' => 'Direct from the paddock. Exclusive stories, technical updates, and championship race reports from Jenkins Motorsports.',
            ],
        ]);
    }

    /**
     * Render published posts filtered by category.
     */
    public function showByCategory(Category $category): Response
    {
        return Inertia::render('Blog', [
            'posts' => $category->posts()
                ->whereNotNull('published_at')
                ->where('published_at', '<=', now())
                ->orderBy('published_at', 'desc')
                ->get()
                ->map(fn ($post) => $this->transformPost($post)),
            'filter' => ['type' => 'Category', 'name' => $category->name],
            'meta' => [
                'title' => $category->name.' | Paddock Pass',
                'description' => "Explore all Paddock Pass articles categorized under {$category->name}.",
            ],
        ]);
    }

    /**
     * Render published posts filtered by tag.
     */
    public function showByTag(Tag $tag): Response
    {
        return Inertia::render('Blog', [
            'posts' => $tag->posts()
                ->whereNotNull('published_at')
                ->where('published_at', '<=', now())
                ->orderBy('published_at', 'desc')
                ->get()
                ->map(fn ($post) => $this->transformPost($post)),
            'filter' => ['type' => 'Tag', 'name' => $tag->name],
            'meta' => [
                'title' => $tag->name.' | Paddock Pass',
                'description' => "Explore all Paddock Pass articles tagged with {$tag->name}.",
            ],
        ]);
    }

    /**
     * Render a single published blog post by slug, including optional JSON-LD.
     */
    public function show(string $slug): Response
    {
        $post = BlogPost::with(['category', 'tags'])
            ->where('slug', $slug)
            ->whereNotNull('published_at')
            ->where('published_at', '<=', now())
            ->firstOrFail();

        $isChampionPost = $post->slug === 'david-jenkins-2026-british-truck-racing-champion';
        $isSeasonInNumbers = $post->slug === '2026-season-in-numbers';

        $metaTitle = $isChampionPost
            ? 'David Jenkins: 2026 British Truck Racing Champion'
            : $post->title;

        $imageAlt = match (true) {
            $isChampionPost => 'David Jenkins and the #69 MAN TGX on track at Brands Hatch, 2026 BTRC finale',
            $isSeasonInNumbers => 'David Jenkins celebrates the 2026 British Truck Racing Championship title on top of the #69 MAN TGX cab at Brands Hatch',
            default => null,
        };

        $imageCredit = match (true) {
            $isChampionPost => 'Photo: Graham Holbon / holbonphotography.com',
            $isSeasonInNumbers => 'Photo: Az Edwards / AE-Photography.co.uk',
            default => null,
        };

        return Inertia::render('BlogPost', [
            'post' => $this->transformPost($post, true),
            'meta' => [
                'title' => $metaTitle,
                'description' => $post->excerpt,
                'image' => PublicMediaUrl::absoluteUrl($post->image_path),
                'image_alt' => $imageAlt,
                'image_credit' => $imageCredit,
            ],
            'schema' => $this->schemaForPost($post),
        ]);
    }

    /**
     * Load optional per-post JSON-LD from database/data/blog/{slug}.schema.json.
     *
     * @return array<string, mixed>|null
     */
    private function schemaForPost(BlogPost $post): ?array
    {
        $path = database_path('data/blog/'.$post->slug.'.schema.json');
        if (! is_file($path)) {
            return null;
        }

        $decoded = json_decode((string) file_get_contents($path), true);
        if (! is_array($decoded)) {
            return null;
        }

        if (isset($decoded['@graph']) && is_array($decoded['@graph'])) {
            foreach ($decoded['@graph'] as &$node) {
                if (! is_array($node) || ($node['@type'] ?? null) !== 'NewsArticle') {
                    continue;
                }

                if ($post->published_at !== null) {
                    $node['datePublished'] = $post->published_at->toIso8601String();
                    $node['dateModified'] = $post->updated_at?->toIso8601String()
                        ?? $post->published_at->toIso8601String();
                }

                $coverUrl = PublicMediaUrl::absoluteUrl($post->image_path);

                if (isset($node['image']) && is_array($node['image']) && $node['image'] !== []) {
                    foreach ($node['image'] as &$imageNode) {
                        if (! is_array($imageNode)) {
                            continue;
                        }

                        foreach (['url', 'contentUrl'] as $key) {
                            if (! isset($imageNode[$key]) || ! is_string($imageNode[$key])) {
                                continue;
                            }

                            $path = parse_url($imageNode[$key], PHP_URL_PATH);
                            if (is_string($path) && $path !== '') {
                                $absolute = PublicMediaUrl::absoluteUrl($path);
                                if (is_string($absolute) && $absolute !== '') {
                                    $imageNode[$key] = $absolute;
                                }
                            }
                        }
                    }
                    unset($imageNode);
                } elseif (is_string($coverUrl) && $coverUrl !== '') {
                    $node['image'] = [
                        [
                            '@type' => 'ImageObject',
                            'url' => $coverUrl,
                        ],
                    ];
                }
            }
            unset($node);
        }

        return $decoded;
    }

    /**
     * @return array<string, mixed>
     */
    private function transformPost(BlogPost $post, bool $full = false): array
    {
        $imagePath = PublicMediaUrl::browserPath($post->image_path);
        $data = [
            'id' => $post->id,
            'title' => $post->title,
            'slug' => $post->slug,
            'excerpt' => $post->excerpt,
            'image_path' => $imagePath !== '' ? $imagePath : null,
            'published_at' => $post->published_at->format('M d, Y'),
            'category' => $post->category ? ['name' => $post->category->name, 'slug' => $post->category->slug] : null,
            'tags' => $post->tags->map(fn ($tag) => ['name' => $tag->name, 'slug' => $tag->slug]),
        ];

        if ($full) {
            $data['content'] = $post->content;
            $data['video_url'] = $post->video_url;
            $data['is_featured'] = $post->is_featured;
        }

        return $data;
    }
}
