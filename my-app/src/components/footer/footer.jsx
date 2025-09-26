import "./footer.css";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-section">
                    <h3 className="footer-logo">Foodieland</h3>
                    <p className="footer-description">
                        Discover delicious recipes and food adventures with Foodieland. Your go-to source for culinary inspiration and mouthwatering dishes.
                    </p>
                    <div className="social-links">
                        <a href="#" className="social-link">Facebook</a>
                        <a href="#" className="social-link">Instagram</a>
                        <a href="#" className="social-link">Twitter</a>
                    </div>
                </div>

                <div className="footer-section">
                    <h4 className="footer-title">Quick Links</h4>
                    <ul className="footer-links">
                        <li><a href="#">Home</a></li>
                        <li><a href="#">About Us</a></li>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">Contact</a></li>
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Terms of Service</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4 className="footer-title">Categories</h4>
                    <ul className="footer-links">
                        <li><a href="#">Appetizers</a></li>
                        <li><a href="#">Main Courses</a></li>
                        <li><a href="#">Desserts</a></li>
                        <li><a href="#">Beverages</a></li>
                        <li><a href="#">Salads</a></li>
                        <li><a href="#">Snacks</a></li>
                    </ul>
                </div>

                {/* Contact Info Section */}
                <div className="footer-section">
                    <h4 className="footer-title">Contact Info</h4>
                    <div className="contact-info">
                        <p>📧 info@foodieland.com</p>
                        <p>📞 +1 (555) 123-4567</p>
                        <p>📍 123 Culinary Ave, Flavor Town</p>
                        <p>🕒 Mon-Fri: 9AM-6PM</p>
                    </div>
                </div>
            </div>

            {/* Copyright Section */}
            <div className="footer-bottom">
                <div className="footer-bottom-content">
                    <p>&copy; 2024 Foodieland. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
export default Footer;
