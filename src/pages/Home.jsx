import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ShareButtons from '../components/ShareButtons'
import './Home.css'

function Home() {
    const [todayNewspaper, setTodayNewspaper] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        fetchTodayNewspaper()
    }, [])

    const fetchTodayNewspaper = async () => {
        try {
            const response = await fetch('/api/newspapers/today')
            if (!response.ok) {
                throw new Error('No newspaper available for today')
            }
            const data = await response.json()
            setTodayNewspaper(data)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    }

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-content fade-in">
                        <h1 className="hero-title telugu-text">
                            స్వాగతం
                        </h1>
                        <h2 className="hero-subtitle">
                            Welcome to <span className="gradient-text">Bharatiya Velugu</span>
                        </h2>
                        <p className="hero-description">
                            Your daily source for Telugu news. Read today's e-paper online,
                            browse our archive, and stay connected with your community.
                        </p>
                        <p className="hero-description telugu-text">
                            మీ రోజువారీ తెలుగు వార్తల మూలం. నేటి ఈ-పేపర్ చదవండి,
                            మా ఆర్కైవ్‌ను బ్రౌజ్ చేయండి.
                        </p>
                    </div>
                </div>
            </section>

            {/* Today's Newspaper Section */}
            <section className="today-section">
                <div className="container">
                    <h2 className="section-title">
                        <span className="gradient-text">Today's Newspaper</span>
                    </h2>

                    {loading && (
                        <div className="loading-state">
                            <div className="spinner"></div>
                            <p>Loading today's newspaper...</p>
                        </div>
                    )}

                    {error && (
                        <div className="error-state card">
                            <h3>📰 No Newspaper Available</h3>
                            <p>{error}</p>
                            <p className="telugu-text">ఈరోజు వార్తాపత్రిక అందుబాటులో లేదు</p>
                            <Link to="/archive" className="btn btn-primary mt-lg">
                                Browse Archive
                            </Link>
                        </div>
                    )}

                    {!loading && !error && todayNewspaper && (
                        <div className="newspaper-card card-premium fade-in">
                            <div className="newspaper-header">
                                <div className="newspaper-date">
                                    <span className="date-icon">📅</span>
                                    <div>
                                        <h3>{formatDate(todayNewspaper.date)}</h3>
                                        <p className="newspaper-meta">
                                            {todayNewspaper.pages} pages • Published today
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="newspaper-preview">
                                <div className="preview-placeholder">
                                    <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                                        <rect width="120" height="120" rx="8" fill="url(#newspaper-gradient)" />
                                        <rect x="15" y="15" width="90" height="12" rx="2" fill="white" opacity="0.9" />
                                        <rect x="15" y="35" width="60" height="8" rx="2" fill="white" opacity="0.7" />
                                        <rect x="15" y="50" width="90" height="4" rx="1" fill="white" opacity="0.5" />
                                        <rect x="15" y="58" width="90" height="4" rx="1" fill="white" opacity="0.5" />
                                        <rect x="15" y="66" width="70" height="4" rx="1" fill="white" opacity="0.5" />
                                        <rect x="15" y="80" width="40" height="25" rx="2" fill="white" opacity="0.6" />
                                        <rect x="60" y="80" width="45" height="4" rx="1" fill="white" opacity="0.5" />
                                        <rect x="60" y="88" width="45" height="4" rx="1" fill="white" opacity="0.5" />
                                        <rect x="60" y="96" width="35" height="4" rx="1" fill="white" opacity="0.5" />
                                        <defs>
                                            <linearGradient id="newspaper-gradient" x1="0" y1="0" x2="120" y2="120">
                                                <stop offset="0%" stopColor="#FF9933" />
                                                <stop offset="100%" stopColor="#138808" />
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                    <p className="telugu-text">భారతీయ వెలుగు</p>
                                </div>
                            </div>

                            <div className="newspaper-actions">
                                <Link
                                    to={`/reader/${todayNewspaper.date}`}
                                    className="btn btn-primary btn-lg"
                                >
                                    📖 Read Now
                                </Link>
                                <Link
                                    to="/archive"
                                    className="btn btn-outline btn-lg"
                                >
                                    📚 View Archive
                                </Link>
                            </div>

                            <ShareButtons
                                newspaperDate={todayNewspaper.date}
                                title={`భారతీయ వెలుగు - ${formatDate(todayNewspaper.date)}`}
                            />
                        </div>
                    )}
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <h2 className="section-title text-center">
                        Why Choose <span className="gradient-text">Bharatiya Velugu</span>?
                    </h2>

                    <div className="features-grid">
                        <div className="feature-card card slide-in-right">
                            <div className="feature-icon">📱</div>
                            <h3>Read Anywhere</h3>
                            <p>Access your daily newspaper on any device - desktop, tablet, or mobile</p>
                            <p className="telugu-text">ఎక్కడైనా చదవండి</p>
                        </div>

                        <div className="feature-card card slide-in-right">
                            <div className="feature-icon">🔍</div>
                            <h3>Easy Navigation</h3>
                            <p>Zoom, pan, and navigate through pages with intuitive controls</p>
                            <p className="telugu-text">సులభ నావిగేషన్</p>
                        </div>

                        <div className="feature-card card slide-in-right">
                            <div className="feature-icon">📤</div>
                            <h3>Share Easily</h3>
                            <p>Share news with family and friends on WhatsApp, Facebook, and more</p>
                            <p className="telugu-text">సులభంగా షేర్ చేయండి</p>
                        </div>

                        <div className="feature-card card slide-in-right">
                            <div className="feature-icon">📚</div>
                            <h3>Complete Archive</h3>
                            <p>Browse and read past editions anytime from our comprehensive archive</p>
                            <p className="telugu-text">పూర్తి ఆర్కైవ్</p>
                        </div>

                        <div className="feature-card card slide-in-right">
                            <div className="feature-icon">🌙</div>
                            <h3>Dark Mode</h3>
                            <p>Comfortable reading experience with light and dark themes</p>
                            <p className="telugu-text">డార్క్ మోడ్</p>
                        </div>

                        <div className="feature-card card slide-in-right">
                            <div className="feature-icon">⚡</div>
                            <h3>Fast Loading</h3>
                            <p>Optimized for quick access to your daily news</p>
                            <p className="telugu-text">వేగవంతమైన లోడింగ్</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home
