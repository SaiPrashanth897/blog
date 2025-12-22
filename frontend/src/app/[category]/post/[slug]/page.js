"use client";
import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export default function PostPage() {
    const params = useParams();
    const { slug } = params;
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const res = await fetch(`${API_URL}/posts/${slug}`);
                if (res.ok) {
                    const data = await res.json();
                    setPost(data);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        if (slug) fetchPost();
    }, [slug]);

    if (loading) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Loading...</div>;
    if (!post) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Post not found</div>;

    return (
        <div className="container" style={{ padding: '4rem 0', maxWidth: '800px' }}>
            <span style={{
                background: 'rgba(99, 102, 241, 0.1)',
                color: 'var(--primary)',
                padding: '0.25rem 0.75rem',
                borderRadius: '20px',
                fontSize: '0.875rem',
                fontWeight: '600'
            }}>
                {post.category?.name}
            </span>

            <h1 className="heading-gradient" style={{ fontSize: '3rem', margin: '1rem 0 2rem' }}>
                {post.title}
            </h1>

            <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)', marginBottom: '3rem', fontSize: '0.9rem' }}>
                <span>By {post.author.name}</span>
                <span>•</span>
                <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                <span>•</span>
                <span>{post.views} Views</span>
            </div>

            <div className="content" style={{ lineHeight: '1.8', fontSize: '1.1rem' }}>
                {post.content.split('\n').map((line, i) => (
                    <p key={i} style={{ marginBottom: '1.5rem' }}>{line}</p>
                ))}
            </div>
        </div>
    );
}
