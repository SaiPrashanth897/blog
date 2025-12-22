"use client";
import { useState, useEffect } from 'react';
import { useAuth } from '../../../context/AuthContext';
import styles from '../../dashboard.module.css';

export default function UserManagement() {
    const { user } = useAuth();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCreate, setShowCreate] = useState(false);
    const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'READER' });
    const [refetchTrigger, setRefetchTrigger] = useState(0);

    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await fetch(`${API_URL}/users`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (res.ok) {
                    const data = await res.json();
                    setUsers(data);
                }
            } catch (error) {
                console.error("Error fetching users");
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, [refetchTrigger, API_URL]);

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${API_URL}/users`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(newUser)
            });
            if (res.ok) {
                setShowCreate(false);
                setNewUser({ name: '', email: '', password: '', role: 'READER' });
                setRefetchTrigger(prev => prev + 1);
                alert('User created successfully');
            } else {
                alert('Failed to create user');
            }
        } catch (error) {
            alert('Error creating user');
        }
    };

    const handleRoleUpdate = async (userId, newRole) => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${API_URL}/users/${userId}/role`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ role: newRole })
            });
            if (res.ok) {
                setRefetchTrigger(prev => prev + 1); // Refresh list code
            }
        } catch (error) {
            alert('Error updating role');
        }
    };

    if (loading) return <div>Loading users...</div>;

    return (
        <div className="container">
            <h1 className="heading-gradient" style={{ marginBottom: '2rem' }}>User Management</h1>

            <button className="btn btn-primary" onClick={() => setShowCreate(!showCreate)} style={{ marginBottom: '2rem' }}>
                {showCreate ? 'Cancel' : 'Add New User'}
            </button>

            {showCreate && (
                <div className="card" style={{ marginBottom: '2rem' }}>
                    <h2>Create User</h2>
                    <form onSubmit={handleCreate} style={{ display: 'grid', gap: '1rem', maxWidth: '400px' }}>
                        <input placeholder="Name" value={newUser.name} onChange={e => setNewUser({ ...newUser, name: e.target.value })} required style={{ padding: '0.5rem' }} />
                        <input placeholder="Email" type="email" value={newUser.email} onChange={e => setNewUser({ ...newUser, email: e.target.value })} required style={{ padding: '0.5rem' }} />
                        <input placeholder="Password" type="password" value={newUser.password} onChange={e => setNewUser({ ...newUser, password: e.target.value })} required style={{ padding: '0.5rem' }} />
                        <select value={newUser.role} onChange={e => setNewUser({ ...newUser, role: e.target.value })} style={{ padding: '0.5rem' }}>
                            <option value="READER">Reader</option>
                            <option value="WRITER">Writer</option>
                            <option value="ADMIN">Admin</option>
                        </select>
                        <button type="submit" className="btn btn-primary">Create</button>
                    </form>
                </div>
            )}

            <div className="card">
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '1px solid #ddd' }}>
                            <th style={{ padding: '1rem' }}>Name</th>
                            <th style={{ padding: '1rem' }}>Email</th>
                            <th style={{ padding: '1rem' }}>Role</th>
                            <th style={{ padding: '1rem' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(u => (
                            <tr key={u.id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '1rem' }}>{u.name}</td>
                                <td style={{ padding: '1rem' }}>{u.email}</td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '4px',
                                        background: u.role === 'ADMIN' ? '#eef2ff' : '#f3f4f6',
                                        color: u.role === 'ADMIN' ? '#4f46e5' : '#374151',
                                        fontSize: '0.875rem'
                                    }}>{u.role}</span>
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    {u.role !== 'ADMIN' && (
                                        <select
                                            value={u.role}
                                            onChange={(e) => handleRoleUpdate(u.id, e.target.value)}
                                            style={{ padding: '0.25rem' }}
                                        >
                                            <option value="READER">Reader</option>
                                            <option value="WRITER">Writer</option>
                                            <option value="ADMIN">Admin</option>
                                        </select>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
