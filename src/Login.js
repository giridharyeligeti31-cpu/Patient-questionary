import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import csLogo from './assets/cs-logo.jpg';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        if (username === 'admin' && password === 'admin123') {
            localStorage.setItem('isLoggedIn', 'true');
            navigate('/health-calendar');
        } else {
            alert('Wrong credentials');
        }
    };

    return (
        <div className="login-container">
            <div className="login-card neu-card">
                <div className="login-header">
                    <img src={csLogo} alt="Cedars-Sinai Logo" className="login-logo" />
                    <h2>Clinical Portal</h2>
                    <p>Sign in to access patient records</p>
                </div>

                <form onSubmit={handleLogin} className="login-form">
                    <div className="form-group">
                        <label>Username</label>
                        <input
                            type="text"
                            className="neu-input"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter username"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            className="neu-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password"
                            required
                        />
                    </div>

                    {error && <p className="login-error">{error}</p>}

                    <button type="submit" className="neu-button btn-primary login-btn">
                        Login
                    </button>
                </form>

                <div className="login-footer">
                    <p>&copy; 2026 Cedars-Sinai Medical Center</p>
                </div>
            </div>
        </div>
    );
}

export default Login;
