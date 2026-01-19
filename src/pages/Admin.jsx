import { useState, useEffect } from 'react'
import './Admin.css'

function Admin() {
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [loginError, setLoginError] = useState('')
    const [loading, setLoading] = useState(false)

    // Upload form state
    const [uploadDate, setUploadDate] = useState(new Date().toISOString().split('T')[0])
    const [uploadTitle, setUploadTitle] = useState('')
    const [uploadPages, setUploadPages] = useState(1)
    const [uploadFile, setUploadFile] = useState(null)
    const [uploadStatus, setUploadStatus] = useState('')

    // Newspapers management state
    const [newspapers, setNewspapers] = useState([])
    const [fetchingNewspapers, setFetchingNewspapers] = useState(false)

    // Fetch newspapers when logged in
    useEffect(() => {
        if (isLoggedIn) {
            fetchNewspapers()
        }
    }, [isLoggedIn])

    const fetchNewspapers = async () => {
        setFetchingNewspapers(true)
        try {
            const response = await fetch('/api/newspapers')
            if (response.ok) {
                const data = await response.json()
                setNewspapers(data)
            }
        } catch (err) {
            console.error('Failed to fetch newspapers:', err)
        } finally {
            setFetchingNewspapers(false)
        }
    }

    const handleLogin = async (e) => {
        e.preventDefault()
        setLoginError('')
        setLoading(true)

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            })

            if (response.ok) {
                const data = await response.json()
                localStorage.setItem('adminToken', data.token)
                setIsLoggedIn(true)
            } else {
                setLoginError('Invalid username or password')
            }
        } catch (err) {
            setLoginError('Login failed. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    const handleLogout = () => {
        localStorage.removeItem('adminToken')
        setIsLoggedIn(false)
        setUsername('')
        setPassword('')
    }

    const handleFileChange = (e) => {
        const file = e.target.files[0]
        if (file && file.type === 'application/pdf') {
            setUploadFile(file)
            setUploadStatus('')
        } else {
            setUploadStatus('Please select a PDF file')
            setUploadFile(null)
        }
    }

    const handleUpload = async (e) => {
        e.preventDefault()

        if (!uploadFile) {
            setUploadStatus('Please select a file')
            return
        }

        setLoading(true)
        setUploadStatus('Uploading...')

        const formData = new FormData()
        formData.append('newspaper', uploadFile)
        formData.append('date', uploadDate)
        formData.append('title', uploadTitle)
        formData.append('pages', uploadPages)

        try {
            const token = localStorage.getItem('adminToken')
            const response = await fetch('/api/newspapers/upload', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
                body: formData,
            })

            if (response.ok) {
                setUploadStatus('✅ Newspaper uploaded successfully!')
                setUploadFile(null)
                setUploadTitle('')
                setUploadPages(1)
                setUploadDate(new Date().toISOString().split('T')[0])
                // Reset file input
                e.target.reset()
                // Refresh newspapers list
                fetchNewspapers()
            } else {
                const error = await response.json()
                setUploadStatus(`❌ Upload failed: ${error.message}`)
            }
        } catch (err) {
            setUploadStatus('❌ Upload failed. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (newspaperId, newspaperDate) => {
        if (!confirm(`Are you sure you want to delete the newspaper from ${newspaperDate}? This action cannot be undone.`)) {
            return
        }

        try {
            const token = localStorage.getItem('adminToken')
            const response = await fetch(`/api/newspapers/${newspaperId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            })

            if (response.ok) {
                // Refresh newspapers list
                fetchNewspapers()
                setUploadStatus('✅ Newspaper deleted successfully!')
                setTimeout(() => setUploadStatus(''), 3000)
            } else {
                const error = await response.json()
                alert(`Failed to delete: ${error.message}`)
            }
        } catch (err) {
            alert('Failed to delete newspaper. Please try again.')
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

    // Login Screen
    if (!isLoggedIn) {
        return (
            <div className="admin-page">
                <div className="container">
                    <div className="admin-login-container">
                        <div className="admin-login-card card-premium fade-in">
                            <div className="admin-login-header">
                                <h1 className="gradient-text">Admin Login</h1>
                                <p className="telugu-text">అడ్మిన్ లాగిన్</p>
                            </div>

                            <form onSubmit={handleLogin} className="admin-login-form">
                                <div className="form-group">
                                    <label htmlFor="username">Username</label>
                                    <input
                                        id="username"
                                        type="text"
                                        className="input"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        placeholder="Enter username"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="password">Password</label>
                                    <input
                                        id="password"
                                        type="password"
                                        className="input"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Enter password"
                                        required
                                    />
                                </div>

                                {loginError && (
                                    <div className="error-message">
                                        ❌ {loginError}
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    className="btn btn-primary btn-lg"
                                    disabled={loading}
                                >
                                    {loading ? 'Logging in...' : 'Login'}
                                </button>
                            </form>

                            <div className="admin-info">
                                <p>🔒 Secure admin access</p>
                                <p className="text-sm">Default credentials are in .env file</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    // Admin Dashboard
    return (
        <div className="admin-page">
            <div className="container">
                <div className="admin-header fade-in">
                    <div>
                        <h1 className="gradient-text">Admin Dashboard</h1>
                        <p className="telugu-text">అడ్మిన్ డాష్‌బోర్డ్</p>
                    </div>
                    <button onClick={handleLogout} className="btn btn-outline">
                        Logout
                    </button>
                </div>

                {/* Upload Section */}
                <div className="admin-section card-premium">
                    <h2>📤 Upload Newspaper</h2>
                    <p className="section-description">
                        Upload today's newspaper PDF to make it available for readers
                    </p>

                    <form onSubmit={handleUpload} className="upload-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="upload-date">Date</label>
                                <input
                                    id="upload-date"
                                    type="date"
                                    className="input"
                                    value={uploadDate}
                                    onChange={(e) => setUploadDate(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="upload-pages">Number of Pages</label>
                                <input
                                    id="upload-pages"
                                    type="number"
                                    className="input"
                                    value={uploadPages}
                                    onChange={(e) => setUploadPages(parseInt(e.target.value))}
                                    min="1"
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="upload-title">Title (Optional)</label>
                            <input
                                id="upload-title"
                                type="text"
                                className="input"
                                value={uploadTitle}
                                onChange={(e) => setUploadTitle(e.target.value)}
                                placeholder="e.g., Special Edition, Festival Edition"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="upload-file">PDF File</label>
                            <input
                                id="upload-file"
                                type="file"
                                accept="application/pdf"
                                onChange={handleFileChange}
                                className="file-input"
                                required
                            />
                            {uploadFile && (
                                <p className="file-info">
                                    Selected: {uploadFile.name} ({(uploadFile.size / 1024 / 1024).toFixed(2)} MB)
                                </p>
                            )}
                        </div>

                        {uploadStatus && (
                            <div className={`upload-status ${uploadStatus.includes('✅') ? 'success' : 'error'}`}>
                                {uploadStatus}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="btn btn-primary btn-lg"
                            disabled={loading || !uploadFile}
                        >
                            {loading ? 'Uploading...' : '📤 Upload Newspaper'}
                        </button>
                    </form>
                </div>

                {/* Manage Newspapers Section */}
                <div className="admin-section card">
                    <h2>📚 Manage Newspapers</h2>
                    <p className="section-description">
                        View and manage all uploaded newspapers
                    </p>

                    {fetchingNewspapers ? (
                        <div className="loading-state">
                            <div className="spinner"></div>
                            <p>Loading newspapers...</p>
                        </div>
                    ) : newspapers.length > 0 ? (
                        <div className="newspapers-table">
                            <div className="table-header">
                                <div className="table-cell">Date</div>
                                <div className="table-cell">Title</div>
                                <div className="table-cell">Pages</div>
                                <div className="table-cell">Uploaded</div>
                                <div className="table-cell">Actions</div>
                            </div>
                            {newspapers.map((newspaper) => (
                                <div key={newspaper.id} className="table-row">
                                    <div className="table-cell">
                                        <strong>{formatDate(newspaper.date)}</strong>
                                    </div>
                                    <div className="table-cell">
                                        {newspaper.title || <em>No title</em>}
                                    </div>
                                    <div className="table-cell">
                                        {newspaper.pages} pages
                                    </div>
                                    <div className="table-cell">
                                        {new Date(newspaper.uploadedAt).toLocaleDateString('en-IN')}
                                    </div>
                                    <div className="table-cell table-actions">
                                        <a
                                            href={`/reader/${newspaper.date}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-sm btn-ghost"
                                        >
                                            👁️ View
                                        </a>
                                        <button
                                            onClick={() => handleDelete(newspaper.id, formatDate(newspaper.date))}
                                            className="btn btn-sm btn-danger"
                                        >
                                            🗑️ Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state-small">
                            <p>📭 No newspapers uploaded yet</p>
                        </div>
                    )}
                </div>

                {/* Instructions */}
                <div className="admin-section card">
                    <h2>📋 Instructions</h2>
                    <ul className="instructions-list">
                        <li>Select the date for the newspaper edition</li>
                        <li>Enter the total number of pages in the PDF</li>
                        <li>Optionally add a title for special editions</li>
                        <li>Choose the PDF file from your computer</li>
                        <li>Click upload to publish the newspaper</li>
                        <li>The newspaper will be immediately available to readers</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Admin
