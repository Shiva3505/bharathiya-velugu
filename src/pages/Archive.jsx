import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Archive.css'

function Archive() {
    const [newspapers, setNewspapers] = useState([])
    const [loading, setLoading] = useState(true)
    const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth())
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())

    useEffect(() => {
        fetchNewspapers()
    }, [])

    const fetchNewspapers = async () => {
        try {
            const response = await fetch('/api/newspapers')
            if (response.ok) {
                const data = await response.json()
                setNewspapers(data)
            }
        } catch (err) {
            console.error('Failed to fetch newspapers:', err)
        } finally {
            setLoading(false)
        }
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-IN', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        })
    }

    const getMonthName = (month) => {
        const months = ['January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December']
        return months[month]
    }

    const filteredNewspapers = newspapers.filter(newspaper => {
        const date = new Date(newspaper.date)
        return date.getMonth() === selectedMonth && date.getFullYear() === selectedYear
    })

    const years = [...new Set(newspapers.map(n => new Date(n.date).getFullYear()))].sort((a, b) => b - a)
    const months = Array.from({ length: 12 }, (_, i) => i)

    return (
        <div className="archive-page">
            <div className="container">
                <div className="archive-header fade-in">
                    <h1 className="gradient-text">Newspaper Archive</h1>
                    <p className="telugu-text">వార్తాపత్రిక ఆర్కైవ్</p>
                    <p className="archive-description">
                        Browse and read past editions of Bharatiya Velugu
                    </p>
                </div>

                {/* Filters */}
                <div className="archive-filters card">
                    <div className="filter-group">
                        <label htmlFor="month-select">Month:</label>
                        <select
                            id="month-select"
                            className="input"
                            value={selectedMonth}
                            onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                        >
                            {months.map(month => (
                                <option key={month} value={month}>
                                    {getMonthName(month)}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="filter-group">
                        <label htmlFor="year-select">Year:</label>
                        <select
                            id="year-select"
                            className="input"
                            value={selectedYear}
                            onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                        >
                            {years.length > 0 ? (
                                years.map(year => (
                                    <option key={year} value={year}>
                                        {year}
                                    </option>
                                ))
                            ) : (
                                <option value={new Date().getFullYear()}>
                                    {new Date().getFullYear()}
                                </option>
                            )}
                        </select>
                    </div>

                    <div className="filter-info">
                        <span className="info-badge">
                            {filteredNewspapers.length} edition{filteredNewspapers.length !== 1 ? 's' : ''} found
                        </span>
                    </div>
                </div>

                {/* Newspapers List */}
                {loading ? (
                    <div className="loading-state">
                        <div className="spinner"></div>
                        <p>Loading archive...</p>
                    </div>
                ) : filteredNewspapers.length > 0 ? (
                    <div className="newspapers-grid">
                        {filteredNewspapers.map((newspaper) => (
                            <Link
                                key={newspaper.id}
                                to={`/reader/${newspaper.date}`}
                                className="newspaper-item card fade-in"
                            >
                                <div className="newspaper-item-icon">
                                    📰
                                </div>
                                <div className="newspaper-item-content">
                                    <h3>{formatDate(newspaper.date)}</h3>
                                    <p className="newspaper-item-meta">
                                        {newspaper.pages} pages
                                    </p>
                                    {newspaper.title && (
                                        <p className="newspaper-item-title">{newspaper.title}</p>
                                    )}
                                </div>
                                <div className="newspaper-item-arrow">
                                    →
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state card">
                        <div className="empty-icon">📭</div>
                        <h3>No Newspapers Found</h3>
                        <p>No newspapers available for {getMonthName(selectedMonth)} {selectedYear}</p>
                        <p className="telugu-text">ఈ నెలకు వార్తాపత్రికలు అందుబాటులో లేవు</p>
                    </div>
                )}

                {!loading && newspapers.length === 0 && (
                    <div className="empty-state card">
                        <div className="empty-icon">📰</div>
                        <h3>Archive is Empty</h3>
                        <p>No newspapers have been uploaded yet</p>
                        <p className="telugu-text">ఇంకా వార్తాపత్రికలు అప్‌లోడ్ చేయబడలేదు</p>
                        <Link to="/admin" className="btn btn-primary mt-lg">
                            Go to Admin Panel
                        </Link>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Archive
