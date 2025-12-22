"use client";

const UserTable = ({ users, onEditRole }) => {
    return (
        <div style={{ overflowX: 'auto', background: 'var(--bg-card)', padding: '1rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
                <thead>
                    <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.1)', textAlign: 'left' }}>
                        <th style={{ padding: '1rem' }}>Name</th>
                        <th style={{ padding: '1rem' }}>Email</th>
                        <th style={{ padding: '1rem' }}>Role</th>
                        <th style={{ padding: '1rem' }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user.id} style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                            <td style={{ padding: '1rem' }}>{user.name}</td>
                            <td style={{ padding: '1rem' }}>{user.email}</td>
                            <td style={{ padding: '1rem' }}>
                                <span style={{
                                    padding: '0.25rem 0.5rem',
                                    borderRadius: '4px',
                                    fontSize: '0.8rem',
                                    background: user.role === 'ADMIN' ? 'var(--primary)' : 'var(--bg-main)',
                                    color: user.role === 'ADMIN' ? 'white' : 'var(--text-main)',
                                    border: '1px solid var(--primary)'
                                }}>
                                    {user.role}
                                </span>
                            </td>
                            <td style={{ padding: '1rem' }}>
                                <button
                                    onClick={() => onEditRole(user)}
                                    className="btn btn-outline"
                                    style={{ padding: '0.25rem 0.75rem', fontSize: '0.9rem' }}
                                >
                                    Edit Role
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default UserTable;
