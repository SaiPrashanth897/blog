"use client";
import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export default function CategoryPage() {
    const params = useParams();
    const category = params.category; // motivation, poetry, inspiration
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            setLoading(true);
            try {
                // capitalize category for matching backend if simpler, or let backend handle case
                const res = await fetch(`${API_URL}/posts?category=${capitalize(category)}`);
                const data = await res.json();
                if (Array.isArray(data)) {
                    setPosts(data);
                }
            } catch (error) {
                console.error("Error fetching posts:", error);
            } finally {
                setLoading(false);
            }
        };

        if (category) {
            fetchPosts();
        }
    }, [category]);



    return (
        <div className="container" style={{ padding: '4rem 0' }}>
            <h1 className="heading-gradient" style={{ fontSize: '3rem', marginBottom: '2rem', textAlign: 'center' }}>
                {capitalize(category)}
            </h1>

            {loading ? (
                <p style={{ textAlign: 'center' }}>Loading inspiration...</p>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {posts.map(post => (
                        <div key={post.id} className="card">
                            <h2>{post.title}</h2>
                            <p style={{ margin: '1rem 0', color: 'var(--text-muted)' }}>
                                {post.content.substring(0, 100)}...
                            </p>
                            <Link href={`/${category}/post/${post.slug}`} style={{ color: 'var(--primary)', fontWeight: '600' }}>
                                Read Article &rarr;
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
