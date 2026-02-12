import React, { useState } from 'react';
import { ShoppingBag, Search, Moon, Sun, Menu, X } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { useTheme } from '../../contexts/ThemeContext';
import styles from './Navbar.module.css';

const Navbar = ({ onSearch }) => {
    const { cartCount, toggleCart } = useCart();
    const { isDarkMode, toggleTheme } = useTheme();
    const { currentUser, logout } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();

    const handleSearch = (e) => {
        if (onSearch) onSearch(e.target.value);
    };

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.navContainer}`}>
                {/* Logo */}
                <NavLink to="/" className={styles.logo}>
                    Ecomitra
                </NavLink>

                {/* Search Bar (Desktop) */}
                <div className={styles.searchBar}>
                    <Search size={20} className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Search products..."
                        onChange={handleSearch}
                        className={styles.searchInput}
                    />
                </div>

                {/* Desktop Actions */}
                <div className={styles.actions}>
                    <button onClick={toggleTheme} className={styles.iconBtn} aria-label="Toggle Theme">
                        {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
                    </button>

                    {currentUser ? (
                        <div className={styles.userMenu}>
                            <NavLink to="/profile" className={styles.profileLink}>Hi, {currentUser.displayName || 'User'}</NavLink>
                            <button onClick={handleLogout} className={styles.authBtn}>Logout</button>
                        </div>
                    ) : (
                        <NavLink to="/login" className={styles.authBtn}>Login</NavLink>
                    )}

                    <div className={styles.cartWrapper} onClick={toggleCart}>
                        <ShoppingBag size={24} className={styles.iconBtn} />
                        {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className={styles.mobileMenuBtn}
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className={styles.mobileMenu}>
                    <input
                        type="text"
                        placeholder="Search..."
                        onChange={handleSearch}
                        className={styles.mobileSearch}
                    />
                    <NavLink to="/" onClick={() => setIsMenuOpen(false)}>Home</NavLink>
                    <NavLink to="/electronics" onClick={() => setIsMenuOpen(false)}>Electronics</NavLink>
                    <NavLink to="/fashion" onClick={() => setIsMenuOpen(false)}>Fashion</NavLink>
                    {currentUser ? (
                        <>
                            <NavLink to="/profile" className={styles.mobileUser} onClick={() => setIsMenuOpen(false)}>
                                Hi, {currentUser.displayName || 'User'}
                            </NavLink>
                            <button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className={styles.mobileAuthBtn}>Logout</button>
                        </>
                    ) : (
                        <NavLink to="/login" onClick={() => setIsMenuOpen(false)}>Login</NavLink>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
