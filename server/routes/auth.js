import express from 'express'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const router = express.Router()

// In-memory admin credentials (in production, use database)
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin'
const ADMIN_PASSWORD_HASH = bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'bharatiya@2026', 10)

// Login
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body

        if (!username || !password) {
            return res.status(400).json({ error: 'Username and password are required' })
        }

        // Verify credentials
        if (username !== ADMIN_USERNAME) {
            return res.status(401).json({ error: 'Invalid credentials' })
        }

        const validPassword = await bcrypt.compare(password, ADMIN_PASSWORD_HASH)
        if (!validPassword) {
            return res.status(401).json({ error: 'Invalid credentials' })
        }

        // Generate JWT token
        const token = jwt.sign(
            { username, role: 'admin' },
            process.env.JWT_SECRET || 'your-secret-key-change-this-in-production',
            { expiresIn: '24h' }
        )

        res.json({
            token,
            message: 'Login successful',
            user: { username, role: 'admin' }
        })
    } catch (err) {
        console.error('Login error:', err)
        res.status(500).json({ error: 'Login failed' })
    }
})

// Verify token
router.get('/verify', (req, res) => {
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]

    if (!token) {
        return res.status(401).json({ error: 'No token provided' })
    }

    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key-change-this-in-production')
        res.json({ valid: true, user: verified })
    } catch (err) {
        res.status(403).json({ error: 'Invalid token' })
    }
})

// Logout (client-side token removal)
router.post('/logout', (req, res) => {
    res.json({ message: 'Logout successful' })
})

export default router
