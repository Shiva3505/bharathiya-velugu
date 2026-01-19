import { Link } from 'react-router-dom'
import { useState } from 'react'
import './Header.css'

function Header({ theme, toggleTheme }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    return (
        <header className="header">
            <div className="container">
                <div className="header-content">
                    {/* Logo */}
                    <Link to="/" className="logo">
                        <div className="logo-icon">
                            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                                <circle cx="20" cy="20" r="18" fill="url(#gradient)" />
                                <path d="M20 8L24 16H16L20 8Z" fill="white" />
                                <path d="M20 32L16 24H24L20 32Z" fill="white" />
                                <circle cx="20" cy="20" r="4" fill="white" />
                                <defs>
                                    <linearGradient id="gradient" x1="0" y1="0" x2="40" y2="40">
                                        <stop offset="0%" stopColor="#FF9933" />
                                        <stop offset="100%" stopColor="#138808" />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </div>
                        <div className="logo-text">
                            <h1 className="telugu-text">భారతీయ వెలుగు</h1>
                            <span className="logo-subtitle">Bharatiya Velugu</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="nav-desktop">
                        <Link to="/" className="nav-link">
                            <span>🏠</span> Home
                        </Link>
                        <Link to="/archive" className="nav-link">
                            <span>📰</span> Archive
                        </Link>
                    </nav>

                    {/* Theme Toggle */}
                    <button
                        className="theme-toggle"
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                    >
                        {theme === 'light' ? '🌙' : '☀️'}
                    </button>

                    {/* Mobile Menu Button */}
                    <button
                        className="mobile-menu-btn"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? '✕' : '☰'}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <nav className="nav-mobile">
                        <Link to="/" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                            <span>🏠</span> Home
                        </Link>
                        <Link to="/archive" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                            <span>📰</span> Archive
                        </Link>
                    </nav>
                )}
            </div>
        </header>
    )
}

export default Header
