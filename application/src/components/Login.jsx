import React, { useState } from 'react';
import Login from './Login';

const App = () => {
    const [token, setToken] = useState(null);

    const handleLogout = () => {
        setToken(null);
    };

    return (
        <div style={{ padding: '20px' }}>
            {token ? (
                <div>
                    <h2>Welcome! 🎉</h2>
                    <p>You are logged in with token: {token}</p>
                    <button onClick={handleLogout} style={{ padding: '8px 16px' }}>
                        Logout
                    </button>
                </div>
            ) : (
                <Login token={token} setToken={setToken} />
            )}
        </div>
    );
};

export default App;
