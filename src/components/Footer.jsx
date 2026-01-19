import './Footer.css'

function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3 className="telugu-text">భారతీయ వెలుగు</h3>
                        <p>Your trusted source for daily Telugu news</p>
                        <p className="telugu-text">మీ నమ్మకమైన తెలుగు వార్తా మూలం</p>
                    </div>

                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <ul className="footer-links">
                            <li><a href="/">Home</a></li>
                            <li><a href="/archive">Archive</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Contact</h4>
                        <p>Email: info@bharatiyavelugu.com</p>
                        <p>Phone: +91 XXXXXXXXXX</p>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} Bharatiya Velugu. All rights reserved.</p>
                    <p className="footer-tagline">
                        Bringing Telugu journalism to the digital age
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
