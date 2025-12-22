"use client";
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useAuth } from '../../../context/AuthContext';

export default function PostPage() {
    const { slug } = useParams();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!slug) return;

        const fetchPost = async () => {
            try {
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/posts/${slug}`);
                if (!res.ok) {
                    if (res.status === 404) throw new Error('Post not found');
                    const errData = await res.json();
                    throw new Error(errData.message || `Failed to load post (${res.status})`);
                }
                const data = await res.json();
                setPost(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, [slug]);

    if (loading) return <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>Loading post...</div>;
    if (error) return <div className="container" style={{ padding: '4rem 0', textAlign: 'center', color: 'red' }}>Error: {error}</div>;
    if (!post) return null;

    return (
        <article className="container" style={{ padding: '4rem 0', maxWidth: '800px' }}>
            <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <span style={{
                    background: 'var(--primary)',
                    color: 'white',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '50px',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    display: 'inline-block',
                    marginBottom: '1rem'
                }}>
                    {post.category?.name || 'Blog'}
                </span>
                <h1 className="heading-gradient" style={{ fontSize: '3rem', lineHeight: '1.2', marginBottom: '1rem' }}>
                    {post.title}
                </h1>
                <div style={{ color: 'var(--text-muted)', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <span>By {post.author?.name || 'Anonymous'}</span>
                    <span>•</span>
                    <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                    <span>•</span>
                    <span>{post.views || 0} views</span>
                </div>
            </header>

            <div
                className="post-content"
                style={{ fontSize: '1.125rem', lineHeight: '1.8', color: 'var(--text-main)' }}
                // Using dangerouslySetInnerHTML assuming sanitized content from WYSIWYG, 
                // in real app use a sanitizer like DOMPurify
                dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <div style={{ marginTop: '3rem', borderTop: '1px solid #eee', paddingTop: '2rem' }}>
                <h3>Tags</h3>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                    {post.tags.map(tag => (
                        <span key={tag} style={{ background: '#f1f5f9', padding: '0.25rem 0.75rem', borderRadius: '4px', fontSize: '0.9rem', color: '#64748b' }}>
                            #{tag}
                        </span>
                    ))}
                </div>
            </div>
        </article>
    );
}
