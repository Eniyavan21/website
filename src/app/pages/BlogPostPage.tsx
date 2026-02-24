import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { client, urlFor, BLOG_POST_BY_SLUG_QUERY } from '../../lib/sanity';
import { PortableText } from '@portabletext/react';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, User, Clock } from 'lucide-react';
import { format } from 'date-fns';

// Exact interface matching Sanity query in ragnild-website
interface SanityBlogPost {
    _id: string;
    title: string;
    slug: string;
    description: any[];
    coverimage?: any;
    publishedate: string; // Note: 'publishedate' not 'publishedAt'
}

export function BlogPostPage() {
    const { slug } = useParams<{ slug: string }>();
    const [post, setPost] = useState<SanityBlogPost | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Components for rendering Sanity Portable Text
    const components = {
        types: {
            image: ({ value }: any) => {
                if (!value?.asset?._ref) {
                    return null;
                }
                return (
                    <figure className="my-8">
                        <img
                            alt={value.alt || ' '}
                            loading="lazy"
                            src={urlFor(value).width(800).fit('max').auto('format').url()}
                            className="w-full rounded-xl shadow-lg"
                        />
                        {value.caption && (
                            <figcaption className="mt-2 text-center text-sm text-muted-foreground italic">
                                {value.caption}
                            </figcaption>
                        )}
                    </figure>
                );
            },
            code: ({ value }: any) => (
                <pre className="bg-card border border-border p-4 rounded-lg overflow-x-auto my-6 font-mono text-sm">
                    <code>{value.code}</code>
                </pre>
            ),
        },
        marks: {
            link: ({ children, value }: any) => {
                const rel = !value.href.startsWith('/') ? 'noreferrer noopener' : undefined;
                return (
                    <a
                        href={value.href}
                        rel={rel}
                        className="text-primary hover:underline underline-offset-4"
                    >
                        {children}
                    </a>
                );
            },
        },
        block: {
            h1: ({ children }: any) => (
                <h1 className="text-3xl md:text-4xl font-bold mt-12 mb-6 text-foreground">{children}</h1>
            ),
            h2: ({ children }: any) => (
                <h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4 text-foreground">{children}</h2>
            ),
            h3: ({ children }: any) => (
                <h3 className="text-xl md:text-2xl font-semibold mt-8 mb-3 text-foreground">{children}</h3>
            ),
            blockquote: ({ children }: any) => (
                <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground my-6 text-lg">
                    {children}
                </blockquote>
            ),
            normal: ({ children }: any) => (
                <p className="mb-4 text-lg leading-relaxed text-muted-foreground">{children}</p>
            ),
        },
        list: {
            bullet: ({ children }: any) => (
                <ul className="list-disc list-inside mb-6 space-y-2 text-muted-foreground ml-4">{children}</ul>
            ),
            number: ({ children }: any) => (
                <ol className="list-decimal list-inside mb-6 space-y-2 text-muted-foreground ml-4">{children}</ol>
            ),
        },
    };

    useEffect(() => {
        const fetchPost = async () => {
            if (!slug) return;

            try {
                const data = await client.fetch(BLOG_POST_BY_SLUG_QUERY, { slug });
                setPost(data);
            } catch (error) {
                console.error('Error fetching blog post:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchPost();
    }, [slug]);

    if (isLoading) {
        return (
            <div className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-background">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (!post) {
        return (
            <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center bg-background text-center px-4">
                <h1 className="text-3xl font-bold mb-4 text-foreground">Post not found</h1>
                <p className="text-muted-foreground mb-8">The article you're looking for doesn't exist or has been moved.</p>
                <Link to="/blogs" className="text-primary hover:underline flex items-center gap-2">
                    <ArrowLeft size={16} /> Back to Blogs
                </Link>
            </div>
        );
    }

    const formattedDate = post.publishedate
        ? format(new Date(post.publishedate), 'MMMM d, yyyy')
        : 'Unknown Date';

    return (
        <div className="min-h-screen bg-background pt-32 pb-24 lg:pb-32">

            <article className="max-w-3xl mx-auto px-6 lg:px-8">
                {/* Back Link */}
                <Link
                    to="/blogs"
                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group"
                >
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Insights
                </Link>

                {/* Header */}
                <motion.header
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <h1 className="text-3xl md:text-5xl font-bold text-foreground leading-tight mb-6">
                        {post.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground border-b border-border pb-8">
                        <div className="flex items-center gap-2">
                            <Calendar size={16} />
                            <time dateTime={post.publishedate}>
                                {formattedDate}
                            </time>
                        </div>

                        <div className="flex items-center gap-2">
                            <User size={16} />
                            <span className="font-medium text-foreground">Ragnild Team</span>
                        </div>

                        <div className="flex items-center gap-2 ml-auto">
                            <Clock size={16} />
                            <span>5 min read</span> {/* Placeholder */}
                        </div>
                    </div>
                </motion.header>

                {/* Featured Image */}
                {post.coverimage && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="mb-12 rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10"
                    >
                        <img
                            src={urlFor(post.coverimage).width(1200).height(630).fit('crop').url()}
                            alt={post.title}
                            className="w-full h-auto object-cover"
                        />
                    </motion.div>
                )}

                {/* Content Body */}
                <div className="prose prose-invert prose-lg max-w-none prose-headings:scroll-mt-24 prose-a:text-primary hover:prose-a:text-primary/80">
                    <PortableText value={post.description} components={components} />
                </div>

                {/* Footer / Author Bio */}
                <div className="mt-16 pt-8 border-t border-border flex items-start gap-6">
                    <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
                        <User size={32} className="text-muted-foreground" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">About Ragnild Team</h3>
                        <p className="text-muted-foreground text-sm">
                            Engineering team at Ragnild.
                        </p>
                    </div>
                </div>
            </article>
        </div>
    );
}
