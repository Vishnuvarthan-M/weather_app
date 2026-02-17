import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { userAPI } from '../services/api';
import { FaEnvelope, FaLock } from 'react-icons/fa';
import './Login.css';

const Login = ({ onLogin }) => {
    const [isRegister, setIsRegister] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = isRegister
                ? await userAPI.register(email, password)
                : await userAPI.login(email, password);

            if (response.data.success) {
                localStorage.setItem('token', response.data.token);
                onLogin(response.data.user);
                navigate('/');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Authentication failed');
        } finally {
            setLoading(false);
        }
    };

    const handleSkip = () => {
        navigate('/');
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="login-card glass-card fade-in">
                    <h1 className="login-title">
                        {isRegister ? 'Create Account' : 'Welcome Back'}
                    </h1>
                    <p className="login-subtitle text-secondary">
                        {isRegister
                            ? 'Sign up to save your favorite locations'
                            : 'Login to access your favorites'}
                    </p>

                    {error && (
                        <div className="error-box">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="login-form">
                        <div className="input-group">
                            <FaEnvelope className="input-icon" />
                            <input
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                style={{ paddingLeft: '3rem' }}
                            />
                        </div>

                        <div className="input-group">
                            <FaLock className="input-icon" />
                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                minLength={6}
                                style={{ paddingLeft: '3rem' }}
                            />
                        </div>

                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? (
                                <div className="spinner" style={{ width: '20px', height: '20px' }}></div>
                            ) : (
                                isRegister ? 'Sign Up' : 'Login'
                            )}
                        </button>
                    </form>

                    <div className="login-footer">
                        <button
                            onClick={() => setIsRegister(!isRegister)}
                            className="toggle-btn"
                        >
                            {isRegister
                                ? 'Already have an account? Login'
                                : "Don't have an account? Sign up"}
                        </button>

                        <button onClick={handleSkip} className="skip-btn">
                            Continue without login
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
