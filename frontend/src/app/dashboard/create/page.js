"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../context/AuthContext';
import styles from '../../auth.module.css'; // Reuse form styles

export default function CreatePost() {
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        category: 'Motivation', // Default
        status: 'DRAFT'
    });
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const { user } = useAuth();
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${API_URL}/posts`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                router.push('/dashboard');
            } else {
                alert('Failed to create post');
            }
        } catch (error) {
            alert('Error creating post');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 0' }}>
                <h1 className="heading-gradient" style={{ marginBottom: '2rem' }}>Create New Post</h1>

                <form onSubmit={handleSubmit} className={styles.form + ' card'}>
                    <div className={styles.formGroup}>
                        <label>Title</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            placeholder="Enter an inspiring title..."
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label>Category</label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ddd' }}
                        >
                            <option value="Motivation">Motivation</option>
                            <option value="Poetry">Poetry</option>
                            <option value="Inspiration">Inspiration</option>
                        </select>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Content</label>
                        <textarea
                            name="content"
                            value={formData.content}
                            onChange={handleChange}
                            required
                            rows="12"
                            placeholder="Write your story here..."
                            style={{
                                width: '100%',
                                padding: '1rem',
                                borderRadius: '8px',
                                border: '1px solid #ddd',
                                fontFamily: 'inherit',
                                resize: 'vertical'
                            }}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label>Status</label>
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ddd' }}
                        >
                            <option value="DRAFT">Draft</option>
                            <option value="PUBLISHED">Publish Now</option>
                        </select>
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'Creating...' : 'Create Post'}
                    </button>
                </form>
            </div>
        </div>
    );
}
