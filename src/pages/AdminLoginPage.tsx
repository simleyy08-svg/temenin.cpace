import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { signIn, getCurrentUser } from '../services/supabaseService';

function AdminLoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        // If already logged in, redirect to admin dashboard
        const checkUser = async () => {
            const user = await getCurrentUser();
            if (user) {
                navigate('/admin');
            }
        };
        checkUser();
    }, [navigate]);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await signIn(email, password);
            navigate('/admin');
        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('Login failed');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="section-padding" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="container" style={{ maxWidth: '400px' }}>
                <div className="scenario-card" style={{ padding: '2rem', height: 'auto', aspectRatio: 'auto' }}>
                    <div className="text-center-mb">
                        <h2 className="section-title">Admin Login</h2>
                        <p className="card-desc">Silakan masuk untuk mengelola konten.</p>
                    </div>

                    <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {error && (
                            <div style={{ background: '#fee2e2', color: '#dc2626', padding: '0.75rem', borderRadius: '0.5rem', fontSize: '0.875rem' }}>
                                {error}
                            </div>
                        )}

                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="btn"
                                style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', color: '#334155' }}
                                placeholder="admin@example.com"
                            />
                        </div>

                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="btn"
                                style={{ width: '100%', background: '#f8fafc', border: '1px solid #e2e8f0', color: '#334155' }}
                                placeholder="••••••••"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn btn-primary"
                            style={{ width: '100%', marginTop: '1rem' }}
                        >
                            {loading ? 'Logging in...' : 'Login Masuk'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default AdminLoginPage;
