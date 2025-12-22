"use client";
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import styles from '../dashboard.module.css';

export default function DashboardLayout({ children }) {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        }
    }, [user, loading, router]);

    if (loading || !user) {
        return (
            <div className={styles.loadingContainer}>
                <div className={styles.spinner}>Loading...</div>
            </div>
        );
    }

    return (
        <div className={styles.dashboardLayout}>
            {/* Could add sidebar here if needed */}
            <div className={styles.dashboardContent}>
                {children}
            </div>
        </div>
    );
}
