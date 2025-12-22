"use client";
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import styles from '../auth.module.css';
import Link from 'next/link';

export default function Register() {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [msg, setMsg] = useState('');
    const { register } = useAuth();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMsg('');
        const res = await register(formData.name, formData.email, formData.password);
        if (res.success) {
            setMsg('Registration successful! Please login.');
            setFormData({ name: '', email: '', password: '' });
        } else {
            setError(res.error);
        }
    };

    return (
        <div className={styles.authContainer}>
            <div className={styles.authCard}>
                <h2>Join MindFull</h2>
                <p>Start your inspirational journey today.</p>

                {error && <div className={styles.error}>{error}</div>}
                {msg && <div className={styles.success}>{msg}</div>}

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.formGroup}>
                        <label>Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className={styles.formGroup}>
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className={styles.formGroup}>
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-primary">Create Account</button>
                </form>
                <p className={styles.switchAuth}>
                    Already have an account? <Link href="/login">Login here</Link>
                </p>
            </div>
        </div>
    );
}
