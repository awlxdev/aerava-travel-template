
import { MessageCircle, ArrowUpRight, MapPin } from "lucide-react";

export default function Booking() {
  // Ganti dengan nomor WhatsApp resmi AERAVA
  const whatsappNumber = "628xxxxxxxxxx";

  const message = encodeURIComponent(
    "Halo AERAVA, saya tertarik untuk melakukan booking. Boleh saya mendapatkan informasi lebih lanjut?"
  );

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <section className="booking-section" id="booking">
      <div className="booking-container">
        <div className="booking-content">
          <span className="section-eyebrow">
            <MapPin size={15} />
            PLAN YOUR JOURNEY
          </span>

          <h2>
            Your Triton Bay
            <br />
            Adventure <span>Starts Here.</span>
          </h2>

          <p>
            Temukan keindahan alam Kaimana bersama AERAVA.
            Hubungi kami dan rencanakan perjalanan wisata
            serta pengalaman menginap Anda di Triton Bay.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="booking-button"
          >
            <MessageCircle size={19} />
            Book Your Experience
            <ArrowUpRight size={18} />
          </a>

          <div className="booking-note">
            <span className="booking-dot"></span>
            Contact us directly via WhatsApp
          </div>
        </div>

        <div className="booking-visual">
          <img
            src="/images/gallery/sunset-triton.jpg"
            alt="Sunset di Triton Bay Kaimana"
          />

          <div className="booking-image-caption">
            <span>EXPERIENCE THE BEAUTY</span>
            <strong>Triton Bay, Kaimana</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
