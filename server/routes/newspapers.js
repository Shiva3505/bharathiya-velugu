import express from 'express'
import multer from 'multer'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'
import { authenticateToken } from '../middleware/auth.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const router = express.Router()

// Ensure directories exist
const publicDir = path.join(__dirname, '../../public')
const newspapersDir = path.join(publicDir, 'newspapers')
const dataDir = path.join(__dirname, '../data')

if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true })
if (!fs.existsSync(newspapersDir)) fs.mkdirSync(newspapersDir, { recursive: true })
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true })

// Database file path
const dbPath = path.join(dataDir, 'newspapers.json')

// Initialize database if it doesn't exist
if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify([]))
}

// Helper functions
const readDatabase = () => {
    try {
        const data = fs.readFileSync(dbPath, 'utf8')
        return JSON.parse(data)
    } catch (err) {
        return []
    }
}

const writeDatabase = (data) => {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2))
}

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, newspapersDir)
    },
    filename: (req, file, cb) => {
        const date = req.body.date || new Date().toISOString().split('T')[0]
        const ext = path.extname(file.originalname)
        cb(null, `newspaper-${date}${ext}`)
    }
})

const upload = multer({
    storage,
    limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE) || 10 * 1024 * 1024 }, // 10MB default
    fileFilter: (req, file, cb) => {
        if (file.mimetype === 'application/pdf') {
            cb(null, true)
        } else {
            cb(new Error('Only PDF files are allowed'))
        }
    }
})

// GET all newspapers
router.get('/', (req, res) => {
    try {
        const newspapers = readDatabase()
        res.json(newspapers.sort((a, b) => new Date(b.date) - new Date(a.date)))
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch newspapers' })
    }
})

// GET today's newspaper
router.get('/today', (req, res) => {
    try {
        const newspapers = readDatabase()
        const today = new Date().toISOString().split('T')[0]
        const todayNewspaper = newspapers.find(n => n.date === today)

        if (todayNewspaper) {
            res.json(todayNewspaper)
        } else {
            res.status(404).json({ error: 'No newspaper available for today' })
        }
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch today\'s newspaper' })
    }
})

// GET newspaper by date
router.get('/:date', (req, res) => {
    try {
        const newspapers = readDatabase()
        const newspaper = newspapers.find(n => n.date === req.params.date)

        if (newspaper) {
            res.json(newspaper)
        } else {
            res.status(404).json({ error: 'Newspaper not found for this date' })
        }
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch newspaper' })
    }
})

// POST upload newspaper (admin only)
router.post('/upload', authenticateToken, upload.single('newspaper'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' })
        }

        const { date, title, pages } = req.body

        if (!date) {
            return res.status(400).json({ error: 'Date is required' })
        }

        const newspapers = readDatabase()

        // Check if newspaper for this date already exists
        const existingIndex = newspapers.findIndex(n => n.date === date)

        const newspaperData = {
            id: existingIndex >= 0 ? newspapers[existingIndex].id : Date.now().toString(),
            date,
            title: title || '',
            pages: parseInt(pages) || 1,
            filename: req.file.filename,
            pdfUrl: `/newspapers/${req.file.filename}`,
            uploadedAt: new Date().toISOString()
        }

        if (existingIndex >= 0) {
            // Update existing newspaper
            newspapers[existingIndex] = newspaperData
        } else {
            // Add new newspaper
            newspapers.push(newspaperData)
        }

        writeDatabase(newspapers)

        res.json({
            message: 'Newspaper uploaded successfully',
            newspaper: newspaperData
        })
    } catch (err) {
        console.error('Upload error:', err)
        res.status(500).json({ error: 'Failed to upload newspaper', message: err.message })
    }
})

// DELETE newspaper (admin only)
router.delete('/:id', authenticateToken, (req, res) => {
    try {
        const newspapers = readDatabase()
        const index = newspapers.findIndex(n => n.id === req.params.id)

        if (index === -1) {
            return res.status(404).json({ error: 'Newspaper not found' })
        }

        // Delete the file
        const newspaper = newspapers[index]
        const filePath = path.join(newspapersDir, newspaper.filename)
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath)
        }

        // Remove from database
        newspapers.splice(index, 1)
        writeDatabase(newspapers)

        res.json({ message: 'Newspaper deleted successfully' })
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete newspaper' })
    }
})

export default router
