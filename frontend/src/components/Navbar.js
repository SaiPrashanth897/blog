"use client";
import Link from 'next/link';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

export default function Navbar() {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const pathname = usePathname();

    return (
        <nav className={styles.navbar}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    <span className="heading-gradient">MuseMind</span>
                </Link>

                <div className={styles.navLinks}>
                    <Link href="/motivation" className={pathname === '/motivation' ? styles.active : ''}>
                        Motivation
                    </Link>
                    <Link href="/poetry" className={pathname === '/poetry' ? styles.active : ''}>
                        Poetry
                    </Link>
                    <Link href="/inspiration" className={pathname === '/inspiration' ? styles.active : ''}>
                        Inspiration
                    </Link>
                    {user?.role === 'ADMIN' && (
                        <Link href="/admin" className={pathname === '/admin' ? styles.active : ''}>
                            Admin Panel
                        </Link>
                    )}
                </div>

                <div className={styles.navActions}>
                    <button onClick={toggleTheme} className={styles.themeToggle} aria-label="Toggle theme">
                        {theme === 'dark' ? '☀️' : '🌙'}
                    </button>

                    {user ? (
                        <div className={styles.userMenu}>
                            <Link href="/dashboard" className={styles.userProfile}>
                                <span className={styles.avatar}>
                                    {user.name?.charAt(0).toUpperCase() || 'U'}
                                </span>
                                <span className={styles.userName}>{user.name}</span>
                            </Link>
                            <button onClick={logout} className={styles.logoutBtn}>
                                Logout
                            </button>
                        </div>
                    ) : (
                        <div className={styles.authButtons}>
                            <Link href="/login" className="btn btn-outline">
                                Login
                            </Link>
                            <Link href="/register" className="btn btn-primary">
                                Sign Up
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
