"use client";
import { useState } from 'react';

const EditRoleModal = ({ user, onClose, onUpdate }) => {
    const [role, setRole] = useState(user.role);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        await onUpdate(user.id, role);
        setLoading(false);
        onClose();
    };

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000
        }}>
            <div className="card" style={{ width: '400px', maxWidth: '90%' }}>
                <h3>Edit Role: {user.name}</h3>
                <form onSubmit={handleSubmit} style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <label htmlFor="roleSelect">
                        Select Role:
                        <select
                            id="roleSelect"
                            name="role"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem', borderRadius: 'var(--radius-sm)' }}
                        >
                            <option value="READER">READER</option>
                            <option value="WRITER">WRITER</option>
                            <option value="ADMIN">ADMIN</option>
                        </select>
                    </label>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', justifyContent: 'flex-end' }}>
                        <button type="button" onClick={onClose} className="btn btn-outline">Cancel</button>
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditRoleModal;
