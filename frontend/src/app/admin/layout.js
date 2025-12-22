"use client";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';

export default function AdminLayout({ children }) {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading) {
            if (!user) {
                router.push('/login');
            } else if (user.role !== 'ADMIN') {
                router.push('/dashboard');
            }
        }
    }, [user, loading, router]);

    if (loading || !user || user.role !== 'ADMIN') {
        return (
            <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
                <p>Loading Admin Panel...</p>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
                <h1 className="heading-gradient">Admin Panel</h1>
            </div>
            {children}
        </div>
    );
}
