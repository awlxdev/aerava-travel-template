import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const links = [
        { label: "Home", href: "#home" },
        { label: "Destinations", href: "#destinations" },
        { label: "Packages", href: "#packages" },
        { label: "Homestay", href: "#homestay" },
        { label: "Facilities", href: "#facilities" },
        { label: "Itinerary", href: "#itinerary" },
        { label: "About Us", href: "#about" },
        { label: "Gallery", href: "#gallery" },
    ];

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
            }
        };

        const handleResize = () => {
            if (window.innerWidth > 1200) {
                setMenuOpen(false);
            }
        };

        window.addEventListener("keydown", handleEscape);
        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("keydown", handleEscape);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="navbar">
            <div className="navbar-inner">
                <a
                    href="#home"
                    className="brand"
                    onClick={closeMenu}
                >
                    <span className="brand-mark">A</span>

                    <span>
                        <strong>AERAVA</strong>
                        <small>TRAVEL & HOMESTAY</small>
                    </span>
                </a>

                <nav
                    id="main-navigation"
                    className={`nav-links ${menuOpen ? "active" : ""}`}
                    aria-label="Main navigation"
                >
                    {links.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            onClick={closeMenu}
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                <a
                    href="#booking"
                    className="nav-cta"
                    onClick={closeMenu}
                >
                    <MessageCircle size={17} />
                    <span>Contact Us</span>
                </a>

                <button
                    type="button"
                    className="menu-toggle"
                    onClick={() => setMenuOpen((prev) => !prev)}
                    aria-label={
                        menuOpen
                            ? "Close navigation menu"
                            : "Open navigation menu"
                    }
                    aria-expanded={menuOpen}
                    aria-controls="main-navigation"
                >
                    {menuOpen
                        ? <X size={24} />
                        : <Menu size={24} />
                    }
                </button>
            </div>
        </header>
    );
}
