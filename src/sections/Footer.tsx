import { Link } from "react-router";

/**
 * Contains copyright information and some links to About and Contact pages
 * 
 * @returns Footer element
 */
export const Footer = () => {
    return (
        <div className="footer-section">
            <p className="copyright">2026 Matthew Headley</p>
            <div className="nav-links">
                <Link to="/about">About</Link>
                <p>|</p>
                <Link to="/contact">Contact</Link>
            </div>
        </div>
    );
}