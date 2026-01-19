# Bharatiya Velugu - Telugu Digital Newspaper Platform

A modern, full-stack web application for publishing and reading Telugu newspapers online.

## 🌟 Features

- **Daily Newspaper Publishing**: Upload and publish newspapers in PDF format
- **Online Reading**: Read newspapers with zoom and page navigation controls
- **Archive System**: Browse past editions by month and year
- **Social Sharing**: Share newspapers on WhatsApp, Facebook, Twitter, or copy links
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark Mode**: Comfortable reading in light or dark themes
- **Admin Panel**: Secure admin interface for uploading and managing newspapers
- **Telugu Support**: Full Telugu language support with cultural aesthetics

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project directory**

```bash
cd "c:\Users\shiva\OneDrive\Desktop\news paper"
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

Copy `.env.example` to `.env` and update the values:

```bash
copy .env.example .env
```

**Important**: Change the default admin credentials and JWT secret in production!

Default credentials:
- Username: `admin`
- Password: `bharatiya@2026`

4. **Start the development servers**

Open two terminal windows:

**Terminal 1 - Backend Server:**
```bash
npm run server
```

**Terminal 2 - Frontend Development Server:**
```bash
npm run dev
```

5. **Access the application**

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📁 Project Structure

```
bharatiya-velugu/
├── src/                      # Frontend React application
│   ├── components/          # Reusable components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── ShareButtons.jsx
│   ├── pages/               # Page components
│   │   ├── Home.jsx
│   │   ├── Archive.jsx
│   │   ├── Reader.jsx
│   │   └── Admin.jsx
│   ├── styles/              # CSS styles
│   │   └── index.css
│   ├── App.jsx              # Main app component
│   └── main.jsx             # Entry point
├── server/                   # Backend Node.js server
│   ├── routes/              # API routes
│   │   ├── auth.js
│   │   └── newspapers.js
│   ├── middleware/          # Express middleware
│   │   └── auth.js
│   ├── data/                # JSON database
│   │   └── newspapers.json
│   └── index.js             # Server entry point
├── public/                   # Static files
│   └── newspapers/          # Uploaded newspaper PDFs
├── index.html               # HTML template
├── package.json             # Dependencies
├── vite.config.js           # Vite configuration
└── .env                     # Environment variables
```

## 🔧 API Endpoints

### Authentication

- `POST /api/auth/login` - Admin login
- `GET /api/auth/verify` - Verify JWT token
- `POST /api/auth/logout` - Logout

### Newspapers

- `GET /api/newspapers` - Get all newspapers
- `GET /api/newspapers/today` - Get today's newspaper
- `GET /api/newspapers/:date` - Get newspaper by date (YYYY-MM-DD)
- `POST /api/newspapers/upload` - Upload newspaper (admin only)
- `DELETE /api/newspapers/:id` - Delete newspaper (admin only)

## 👨‍💼 Admin Usage

**Note**: The admin panel is hidden from regular users and not visible in the navigation menu. Only admins who know the URL can access it.

1. Navigate directly to `http://localhost:3000/admin` (or `/admin` on your domain)
2. Login with admin credentials (default: admin / bharatiya@2026)
3. Upload newspaper:
   - Select date
   - Enter number of pages
   - Add optional title
   - Choose PDF file
   - Click upload
4. Manage newspapers:
   - View all uploaded newspapers
   - Delete unwanted newspapers
   - Preview newspapers before sharing

## 🎨 Design Features

- **Indian-Inspired Colors**: Saffron, white, and green color scheme
- **Premium Animations**: Smooth transitions and hover effects
- **Responsive Grid Layouts**: Adapts to all screen sizes
- **Telugu Typography**: Noto Sans Telugu font for authentic appearance
- **Gradient Effects**: Modern gradient backgrounds and text

## 🔒 Security Notes

**For Production Deployment:**

1. Change default admin credentials in `.env`
2. Use a strong, unique JWT secret
3. Enable HTTPS
4. Use a proper database (PostgreSQL/MongoDB)
5. Implement rate limiting
6. Add input validation and sanitization
7. Set up proper CORS policies
8. Use environment-specific configurations

## 📦 Building for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

## 🛠️ Technology Stack

### Frontend
- React 18
- React Router
- Vite
- CSS3 with custom design system

### Backend
- Node.js
- Express
- JWT for authentication
- Multer for file uploads
- bcryptjs for password hashing

### Storage
- Local file system (PDFs)
- JSON file database (metadata)

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🌐 Future Enhancements

- [ ] User authentication and personalization
- [ ] Article-level reading
- [ ] Push notifications
- [ ] Mobile apps (Android & iOS)
- [ ] Subscription model
- [ ] Full-text search
- [ ] Cloud storage integration
- [ ] Database migration (PostgreSQL/MongoDB)
- [ ] Analytics dashboard
- [ ] Multi-language support

## 📄 License

MIT License - Feel free to use this project for your needs.

## 🙏 Credits

Created for Bharatiya Velugu - Bringing Telugu journalism to the digital age.

---

**భారతీయ వెలుగు** - మీ నమ్మకమైన తెలుగు వార్తా మూలం
"# bharathiya-velugu" 
