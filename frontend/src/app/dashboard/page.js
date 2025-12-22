"use client";
import { useAuth } from '../../context/AuthContext';
import styles from '../dashboard.module.css';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { io } from 'socket.io-client';

export default function Dashboard() {
    const { user, token } = useAuth();
    const [stats, setStats] = useState({ posts: 0, views: 0 });
    const [myPosts, setMyPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!token) return;

        const fetchDashboardData = async () => {
            try {
                // Fetch User's Posts
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/posts/dashboard/my-posts`, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                if (res.ok) {
                    const posts = await res.json();
                    setMyPosts(posts);

                    // Calculate Stats
                    const totalViews = posts.reduce((sum, post) => sum + (post.views || 0), 0);
                    setStats({ posts: posts.length, views: totalViews });
                }
            } catch (error) {
                console.error("Failed to fetch dashboard data", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();

        // Socket for real-time updates (Optional enhancement)
        const socket = io(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000');
        socket.on('view_update', (data) => {
            setStats(prev => ({ ...prev, views: prev.views + 1 }));
            // Also update specific post view if in list
            setMyPosts(prev => prev.map(p => p.slug === data.slug ? { ...p, views: (p.views || 0) + 1 } : p));
        });

        return () => socket.disconnect();
    }, [token]);

    if (loading) return <div className="container" style={{ padding: '2rem' }}>Loading dashboard...</div>;

    return (
        <div className="container">
            <header className={styles.header}>
                <h1>Hello, <span className="heading-gradient">{user?.name}</span></h1>
                <p className={styles.roleBadge}>Role: {user?.role}</p>
            </header>

            {/* Stats Row */}
            <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <h3>Total Posts</h3>
                    <p className={styles.statValue}>{stats.posts}</p>
                </div>
                <div className={styles.statCard}>
                    <h3>Total Views</h3>
                    <p className={styles.statValue}>{stats.views}</p>
                </div>
                <div className={styles.statCard}>
                    <h3>Engagement</h3>
                    <p className={styles.statValue}>{stats.views > 100 ? 'High' : 'Growing'}</p>
                </div>
            </div>

            {/* Actions */}
            <div className={styles.actionsSection}>
                <h2>Quick Actions</h2>
                <div className={styles.actionButtons}>
                    {(user?.role === 'WRITER' || user?.role === 'ADMIN') && (
                        <Link href="/dashboard/create" className="btn btn-primary">
                            ✍️ Create New Post
                        </Link>
                    )}
                    <Link href="/profile" className="btn btn-outline">
                        👤 Edit Profile
                    </Link>
                </div>
            </div>

            {/* Recent Activity / My Posts */}
            <div className={styles.recentSection}>
                <h2>Your Recent Posts</h2>
                {myPosts.length === 0 ? (
                    <p className={styles.emptyState}>You haven&apos;t posted anything yet.</p>
                ) : (
                    <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
                        {myPosts.map(post => (
                            <div key={post.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <h4 style={{ marginBottom: '0.5rem' }}>{post.title}</h4>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                        {post.status} • {post.views || 0} views • {new Date(post.createdAt).toLocaleDateString()}
                                    </p>
                                </div>
                                <Link href={`/posts/${post.slug}`} className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}>
                                    View
                                </Link>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
