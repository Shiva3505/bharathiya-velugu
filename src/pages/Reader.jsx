import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import ShareButtons from '../components/ShareButtons'
import './Reader.css'

function Reader() {
    const { date } = useParams()
    const [newspaper, setNewspaper] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [currentPage, setCurrentPage] = useState(1)
    const [zoom, setZoom] = useState(100)

    useEffect(() => {
        fetchNewspaper()
    }, [date])

    const fetchNewspaper = async () => {
        try {
            const response = await fetch(`/api/newspapers/${date}`)
            if (!response.ok) {
                throw new Error('Newspaper not found')
            }
            const data = await response.json()
            setNewspaper(data)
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

    const handleZoomIn = () => {
        setZoom(prev => Math.min(prev + 10, 200))
    }

    const handleZoomOut = () => {
        setZoom(prev => Math.max(prev - 10, 50))
    }

    const handleResetZoom = () => {
        setZoom(100)
    }

    const handleNextPage = () => {
        if (newspaper && currentPage < newspaper.pages) {
            setCurrentPage(prev => prev + 1)
        }
    }

    const handlePrevPage = () => {
        if (currentPage > 1) {
            setCurrentPage(prev => prev - 1)
        }
    }

    if (loading) {
        return (
            <div className="reader-page">
                <div className="container">
                    <div className="loading-state">
                        <div className="spinner"></div>
                        <p>Loading newspaper...</p>
                    </div>
                </div>
            </div>
        )
    }

    if (error || !newspaper) {
        return (
            <div className="reader-page">
                <div className="container">
                    <div className="error-state card">
                        <h2>❌ Newspaper Not Found</h2>
                        <p>{error || 'The requested newspaper could not be found'}</p>
                        <p className="telugu-text">వార్తాపత్రిక కనుగొనబడలేదు</p>
                        <Link to="/archive" className="btn btn-primary mt-lg">
                            Browse Archive
                        </Link>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="reader-page">
            <div className="container">
                {/* Header */}
                <div className="reader-header fade-in">
                    <div className="reader-title">
                        <h1 className="telugu-text">భారతీయ వెలుగు</h1>
                        <p>{formatDate(newspaper.date)}</p>
                    </div>
                    <Link to="/archive" className="btn btn-outline">
                        ← Back to Archive
                    </Link>
                </div>

                {/* Controls */}
                <div className="reader-controls card">
                    <div className="zoom-controls">
                        <button
                            className="btn btn-ghost"
                            onClick={handleZoomOut}
                            disabled={zoom <= 50}
                            aria-label="Zoom out"
                        >
                            🔍−
                        </button>
                        <span className="zoom-level">{zoom}%</span>
                        <button
                            className="btn btn-ghost"
                            onClick={handleZoomIn}
                            disabled={zoom >= 200}
                            aria-label="Zoom in"
                        >
                            🔍+
                        </button>
                        <button
                            className="btn btn-ghost"
                            onClick={handleResetZoom}
                            aria-label="Reset zoom"
                        >
                            Reset
                        </button>
                    </div>

                    <div className="page-controls">
                        <button
                            className="btn btn-ghost"
                            onClick={handlePrevPage}
                            disabled={currentPage === 1}
                            aria-label="Previous page"
                        >
                            ← Previous
                        </button>
                        <span className="page-info">
                            Page {currentPage} of {newspaper.pages}
                        </span>
                        <button
                            className="btn btn-ghost"
                            onClick={handleNextPage}
                            disabled={currentPage === newspaper.pages}
                            aria-label="Next page"
                        >
                            Next →
                        </button>
                    </div>
                </div>

                {/* Viewer */}
                <div className="reader-viewer card">
                    <div
                        className="newspaper-content"
                        style={{ transform: `scale(${zoom / 100})` }}
                    >
                        {newspaper.pdfUrl ? (
                            <iframe
                                src={newspaper.pdfUrl}
                                title="Newspaper PDF"
                                className="pdf-viewer"
                            />
                        ) : (
                            <div className="placeholder-viewer">
                                <svg width="200" height="280" viewBox="0 0 200 280" fill="none">
                                    <rect width="200" height="280" rx="8" fill="url(#page-gradient)" />
                                    <rect x="20" y="20" width="160" height="20" rx="4" fill="white" opacity="0.9" />
                                    <rect x="20" y="50" width="120" height="12" rx="2" fill="white" opacity="0.7" />
                                    <rect x="20" y="75" width="160" height="6" rx="1" fill="white" opacity="0.5" />
                                    <rect x="20" y="85" width="160" height="6" rx="1" fill="white" opacity="0.5" />
                                    <rect x="20" y="95" width="140" height="6" rx="1" fill="white" opacity="0.5" />
                                    <rect x="20" y="115" width="70" height="50" rx="4" fill="white" opacity="0.6" />
                                    <rect x="100" y="115" width="80" height="6" rx="1" fill="white" opacity="0.5" />
                                    <rect x="100" y="125" width="80" height="6" rx="1" fill="white" opacity="0.5" />
                                    <rect x="100" y="135" width="60" height="6" rx="1" fill="white" opacity="0.5" />
                                    <text x="100" y="200" fill="white" fontSize="24" fontWeight="bold" textAnchor="middle">
                                        Page {currentPage}
                                    </text>
                                    <defs>
                                        <linearGradient id="page-gradient" x1="0" y1="0" x2="200" y2="280">
                                            <stop offset="0%" stopColor="#FF9933" />
                                            <stop offset="100%" stopColor="#138808" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                                <p className="placeholder-text">
                                    PDF viewer placeholder - Upload a newspaper to see it here
                                </p>
                                <p className="telugu-text">
                                    PDF వ్యూయర్ ప్లేస్‌హోల్డర్
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Share Section */}
                <ShareButtons
                    newspaperDate={newspaper.date}
                    title={`భారతీయ వెలుగు - ${formatDate(newspaper.date)}`}
                />
            </div>
        </div>
    )
}

export default Reader
