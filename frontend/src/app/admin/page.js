"use client";
import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import UserTable from '../../components/admin/UserTable';
import AddUserForm from '../../components/admin/AddUserForm';
import EditRoleModal from '../../components/admin/EditRoleModal';

export default function AdminDashboard() {
    const { token } = useAuth();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
    const [editingUser, setEditingUser] = useState(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await fetch(`${API_URL}/users`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                const data = await res.json();
                if (res.ok) setUsers(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        if (token) {
            fetchUsers();
        } else {
            // Wait for auth to initialize
            const storedToken = localStorage.getItem('token');
            if (storedToken) {
                // Component might mount before Context updates, but Context will update soon.
                // We can rely on 'token' dependency to trigger this again.
            } else {
                // No token found, loading false (layout will redirect anyway)
                setLoading(false);
            }
        }
    }, [token, API_URL]);

    const handleAddUser = async (userData) => {
        const res = await fetch(`${API_URL}/users`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(userData)
        });

        if (!res.ok) {
            const error = await res.json();
            throw new Error(error.message || 'Failed to create user');
        }

        fetchUsers();
    };

    const handleUpdateRole = async (userId, newRole) => {
        const res = await fetch(`${API_URL}/users/${userId}/role`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ role: newRole })
        });

        if (!res.ok) {
            alert('Failed to update role');
            return;
        }

        fetchUsers();
    };

    if (loading) return <p>Loading users...</p>;

    return (
        <div>
            <AddUserForm onUserAdded={handleAddUser} />

            <h3 style={{ marginBottom: '1rem' }}>Existing Users</h3>
            <UserTable users={users} onEditRole={setEditingUser} />

            {editingUser && (
                <EditRoleModal
                    user={editingUser}
                    onClose={() => setEditingUser(null)}
                    onUpdate={handleUpdateRole}
                />
            )}
        </div>
    );
}
