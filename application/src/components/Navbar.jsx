import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const navStyle = {
        padding: '10px 20px',
        backgroundColor: '#282c34',
        display: 'flex',
        gap: '20px',
        alignItems: 'center',
    };

    const linkStyle = {
        color: 'white',
        textDecoration: 'none',
        fontWeight: 'bold',
    };

    return (
        <nav style={navStyle}>
            <Link to="/" style={linkStyle}>
                Home
            </Link>
            <Link to="/about" style={linkStyle}>
                About
            </Link>
            <Link to="/cart" style={linkStyle}>
                Cart
            </Link>
            <Link to="/login" style={linkStyle}>
                Login
            </Link>
        </nav>
    );
};

export default Navbar;
