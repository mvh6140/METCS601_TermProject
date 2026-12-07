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
                <a href="/METCS601_TermProject/about">About</a>
                <p>|</p>
                <a href="/METCS601_TermProject/contact">Contact</a>
            </div>
        </div>
    );
}