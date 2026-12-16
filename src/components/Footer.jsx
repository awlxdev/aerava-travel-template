
import {
  MapPin,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

export default function Footer() {
  // Ganti dengan nomor WhatsApp resmi AERAVA
  const whatsappNumber = "628xxxxxxxxxx";

  const links = [
    { label: "Home", href: "#home" },
    { label: "Destinations", href: "#destinations" },
    { label: "Packages", href: "#packages" },
    { label: "Homestay", href: "#homestay" },
    { label: "Facilities", href: "#facilities" },
    { label: "Itinerary", href: "#itinerary" },
    { label: "Gallery", href: "#gallery" },
    { label: "About Us", href: "#about" },
  ];

  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-main">

          {/* BRAND */}
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span className="footer-logo-mark">A</span>

              <span>
                <strong>AERAVA</strong>
                <small>TRAVEL & HOMESTAY</small>
              </span>
            </a>

            <p>
              Discover the beauty of Triton Bay.
              Experience unforgettable journeys
              in Kaimana, Papua Barat.
            </p>

            <div className="footer-socials">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact AERAVA via WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* NAVIGATION */}
          <div className="footer-links">
            <h3>Explore</h3>

            {links.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>

          {/* CONTACT */}
          <div className="footer-contact">
            <h3>Get in Touch</h3>

            <div className="footer-contact-item">
              <MapPin size={18} />
              <span>
                Kaimana, Papua Barat, Indonesia
              </span>
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-contact-link"
            >
              Contact via WhatsApp
              <ArrowUpRight size={17} />
            </a>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} AERAVA Travel & Homestay.
            All rights reserved.
          </p>

          <a href="#home">
            Back to Top ↑
          </a>
        </div>

      </div>
    </footer>
  );
}
