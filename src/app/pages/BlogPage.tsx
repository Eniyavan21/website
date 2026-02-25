import { useState, useEffect } from 'react';
import { client, urlFor, BLOG_POSTS_QUERY } from '../../lib/sanity';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Calendar, User } from 'lucide-react';
import { format } from 'date-fns';

// Exact interface matching Sanity query in ragnild-website
interface SanityBlogPost {
    _id: string;
    title: string;
    slug: string;
    description: any[];
    coverimage?: any;
    publishedate: string;
}

// Convert Portable Text blocks to plain text for excerpt
function generateExcerpt(blocks: any[] = [], maxLength: number = 150): string {
    if (!blocks || !Array.isArray(blocks)) return '';
    return blocks
        .map(block => {
            if (block._type !== 'block' || !block.children) return '';
            return block.children.map((child: any) => child.text).join('');
        })
        .join(' ')
        .substring(0, maxLength) + '...';
}

export function BlogPage() {
    const [posts, setPosts] = useState<SanityBlogPost[]>([]);
    const [visiblePosts, setVisiblePosts] = useState<SanityBlogPost[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [error, setError] = useState<string | null>(null);
    const POSTS_PER_PAGE = 9;

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const data = await client.fetch(BLOG_POSTS_QUERY);
                setPosts(data);
                setVisiblePosts(data.slice(0, POSTS_PER_PAGE));
            } catch (err: any) {
                console.error('Error fetching blog posts:', err);
                setError('Failed to load posts. Please ensure http://localhost:5173 is added to your Sanity CORS origins.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchPosts();
    }, []);

    const loadMore = () => {
        const nextPage = page + 1;
        const startIndex = 0;
        const endIndex = nextPage * POSTS_PER_PAGE;
        setVisiblePosts(posts.slice(startIndex, endIndex));
        setPage(nextPage);
    };

    if (isLoading) {
        return (
            <div className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-background">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="overflow-hidden bg-background min-h-screen">
            {/* Header */}
            <section className="relative pt-32 pb-16 lg:pb-32 px-6 lg:px-12 bg-gradient-to-b from-background via-card to-background">
                <div className="max-w-7xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
                            Latest Insights
                        </h1>
                        <p className="text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto">
                            Discover the latest trends, strategies, and technical deep dives from our engineering team.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Blog Grid */}
            <section className="py-16 lg:py-32 px-6 lg:px-12">
                <div className="max-w-7xl mx-auto">
                    {/* Simplified Error Display */}
                    {error && (
                        <div className="text-center py-10">
                            <div className="inline-block p-4 bg-red-900/20 border border-red-500/50 rounded-lg text-red-200 mb-4">
                                {error}
                            </div>
                        </div>
                    )}

                    {posts.length === 0 && !error ? (
                        <div className="text-center text-muted-foreground py-20">
                            <p>No blog posts found yet. Check back soon!</p>
                        </div>
                    ) : (
                        <>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                {visiblePosts.map((post, index) => {
                                    const excerpt = generateExcerpt(post.description);
                                    const formattedDate = post.publishedate
                                        ? format(new Date(post.publishedate), 'MMMM d, yyyy')
                                        : 'Date unknown';

                                    return (
                                        <motion.div
                                            key={post._id}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            whileHover={{ y: -8 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.4 }}
                                        >
                                            <Link to={`/blogs/${post.slug}`} className="group block h-full">
                                                <article className="bg-card border border-border rounded-xl overflow-hidden h-full hover:border-primary/50 hover:shadow-2xl transition-all duration-300 flex flex-col relative group">
                                                    {/* Image */}
                                                    <div className="aspect-video relative overflow-hidden bg-muted">
                                                        {post.coverimage ? (
                                                            <img
                                                                src={urlFor(post.coverimage).width(800).height(450).url()}
                                                                alt={post.title}
                                                                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                                                            />
                                                        ) : (
                                                            <div className="w-full h-full flex items-center justify-center text-muted-foreground bg-secondary/20">
                                                                No Image
                                                            </div>
                                                        )}
                                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                                                    </div>

                                                    {/* Content */}
                                                    <div className="p-6 flex-1 flex flex-col relative z-10 bg-card">
                                                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground mb-4">
                                                            <span className="flex items-center gap-1">
                                                                <Calendar size={12} />
                                                                {formattedDate}
                                                            </span>
                                                            <span className="flex items-center gap-1">
                                                                <User size={12} />
                                                                Ragnild Team
                                                            </span>
                                                        </div>

                                                        <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                                                            {post.title}
                                                        </h3>

                                                        <p className="text-muted-foreground text-sm mb-4 line-clamp-3 flex-1 leading-relaxed">
                                                            {excerpt}
                                                        </p>

                                                        <div className="mt-auto pt-4 border-t border-border flex items-center text-primary font-bold text-xs uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                                                            Read Article →
                                                        </div>
                                                    </div>
                                                </article>
                                            </Link>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            {/* Load More Button */}
                            {visiblePosts.length < posts.length && (
                                <div className="mt-16 text-center">
                                    <button
                                        onClick={loadMore}
                                        className="px-8 py-3 bg-primary text-white rounded-lg hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 font-bold"
                                    >
                                        Load More Articles
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>
        </div>
    );
}
