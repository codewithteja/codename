import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar';
import Home from './components/Home';
import Asidebar from './components/Asidebar';
import About from './components/About';
import Cart from './components/Cart';
import Login from './components/Login';
import Products from './components/Products';
import Searchbar from './components/Searchbar';
import './app.css';


const App = () => {
  const [token, setToken] = useState(() => localStorage.getItem('usertoken') ?? null);

  // Sync token to localStorage
  useEffect(() => {
    if (token) {
      localStorage.setItem('usertoken', token);
    } else {
      localStorage.removeItem('usertoken');
    }
  }, [token]);

  return (
    <Router>
      <Navbar />
      <Asidebar/>

      {/* Show Products only if logged in, else Login */}
      {token ? (
        <Products />
      ) : (
        <Login token={token} setToken={setToken} />
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login token={token} setToken={setToken} />} />
      </Routes>
    </Router>
  );
};

export default App;
