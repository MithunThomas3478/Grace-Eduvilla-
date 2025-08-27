import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../../assets/images/grace eduilla logo .png';

const Header = ({ openModal }) => {
    const [scrolled, setScrolled] = useState(false);
    // 1. മൊബൈൽ മെനുവിന്റെ അവസ്ഥ ട്രാക്ക് ചെയ്യാൻ പുതിയ state
    const [menuOpen, setMenuOpen] = useState(false);

    const handleScroll = () => {
        const offset = window.scrollY;
        if (offset > 50) {
            setScrolled(true);
        } else {
            setScrolled(false);
        }
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    // 2. മെനു തുറക്കാനും അടക്കാനും ഒരു ഫംഗ്ഷൻ
    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };
    
    // 3. ഒരു ലിങ്കിൽ ക്ലിക്ക് ചെയ്യുമ്പോൾ മെനു അടക്കാൻ
    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-container">
                <div className="logo">
                    <img src={logo} alt="Grace Eduvilla Logo" />
                    <h1>GRACE Eduvilla</h1>
                </div>
                
                {/* 4. ബർഗർ ബട്ടണിൽ onClick ഇവന്റ് ചേർക്കുന്നു */}
                <button className="mobile-menu-btn" onClick={toggleMenu}>
                    {/* 5. മെനു തുറന്നിരിക്കുമ്പോൾ 'X' ഐക്കൺ കാണിക്കുന്നു */}
                    {menuOpen ? <i className="fas fa-times"></i> : <i className="fas fa-bars"></i>}
                </button>
                
                {/* 6. menuOpen state അനുസരിച്ച് 'active' ക്ലാസ്സ് ചേർക്കുന്നു */}
                <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
                    <NavLink to="/" onClick={closeMenu} className={({ isActive }) => (isActive ? 'active' : '')}>Home</NavLink>
                    <NavLink to="/about" onClick={closeMenu} className={({ isActive }) => (isActive ? 'active' : '')}>About</NavLink>
                    <NavLink to="/features" onClick={closeMenu} className={({ isActive }) => (isActive ? 'active' : '')}>Features</NavLink>
                    <NavLink to="/boards" onClick={closeMenu} className={({ isActive }) => (isActive ? 'active' : '')}>Boards</NavLink>
                    <NavLink to="/contact" onClick={closeMenu} className={({ isActive }) => (isActive ? 'active' : '')}>Contact</NavLink>
                    
                    <button onClick={() => { closeMenu(); openModal(); }} className="demo-btn">
                        Book Free Demo Class
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Header;