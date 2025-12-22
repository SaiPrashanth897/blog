"use client";
import Link from 'next/link';
import { useAuth } from '../context/AuthContext';

export default function Home() {
    const { user } = useAuth();

    return (
        <div style={{ minHeight: '100vh', padding: '4rem 0' }}>
            {/* Hero Section */}
            <section style={{ textAlign: 'center', padding: '4rem 0' }}>
                <div className="container">
                    <h1 className="heading-gradient" style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>
                        Welcome to MuseMind
                    </h1>
                    <p style={{ fontSize: '1.5rem', color: 'var(--text-muted)', marginBottom: '2.5rem', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>
                        A platform where writers share inspiration, motivation, and poetry
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        {user ? (
                            <Link href="/dashboard" className="btn btn-primary">
                                Go to Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link href="/register" className="btn btn-primary">
                                    Get Started
                                </Link>
                                <Link href="/login" className="btn btn-outline">
                                    Sign In
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section style={{ padding: '4rem 0', background: 'var(--bg-secondary)' }}>
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem' }}>
                        Explore Categories
                    </h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        <Link href="/motivation" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>💪 Motivation</h3>
                            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                                Inspiring stories and powerful messages
                            </p>
                        </Link>
                        <Link href="/poetry" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>📝 Poetry</h3>
                            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                                Beautiful verses and creative expression
                            </p>
                        </Link>
                        <Link href="/inspiration" className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>✨ Inspiration</h3>
                            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                                Uplifting content to brighten your day
                            </p>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
