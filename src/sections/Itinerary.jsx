
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const itineraryTwoDays = [
    {
        time: "DAY 01",
        title: "Kaimana – Pulau Triton",
        description: "Perjalanan menggunakan speedboat dari Kaimana menuju kawasan Pulau Triton."
    },
    {
        time: "EXPLORATION",
        title: "Explore Gugusan Pulau Triton",
        description: "Menikmati perjalanan dan mengabadikan keindahan gugusan pulau di kawasan Triton."
    },
    {
        time: "AFTERNOON",
        title: "Tangga-tangga Pulau Triton",
        description: "Mengunjungi Tangga-tangga Pulau Triton dan menikmati keindahan alam sekitarnya."
    },
    {
        time: "LUNCH",
        title: "Makan Siang di Homestay",
        description: "Menikmati makan siang di Homestay AERAVA."
    },
    {
        time: "AFTERNOON",
        title: "Istirahat atau Snorkeling",
        description: "Waktu untuk beristirahat atau snorkeling di sekitar homestay."
    },
    {
        time: "SUNSET",
        title: "Coffee & Sunset",
        description: "Menikmati kopi atau teh sore sambil menyaksikan matahari terbenam."
    },
    {
        time: "EVENING",
        title: "Makan Malam & Menginap",
        description: "Makan malam dan bermalam di Homestay AERAVA."
    },
    {
        time: "DAY 02",
        title: "Sarapan & Kembali ke Kaimana",
        description: "Sarapan pagi sebelum perjalanan kembali menuju Kaimana."
    }
];

const itineraryOneDay = [
    {
        time: "START",
        title: "Kaimana – Pulau Triton",
        description: "Memulai perjalanan menggunakan speedboat dari Kaimana menuju Pulau Triton."
    },
    {
        time: "EXPLORATION",
        title: "Gugusan Pulau Triton",
        description: "Menikmati keindahan gugusan pulau dan mengabadikan momen perjalanan."
    },
    {
        time: "EXPLORATION",
        title: "Tangga-tangga Pulau Triton",
        description: "Mengunjungi salah satu daya tarik kawasan Pulau Triton."
    },
    {
        time: "LUNCH",
        title: "Makan Siang di Homestay",
        description: "Menikmati makan siang di Homestay AERAVA."
    },
    {
        time: "ACTIVITY",
        title: "Istirahat atau Snorkeling",
        description: "Bersantai atau menikmati aktivitas snorkeling di sekitar homestay."
    },
    {
        time: "RETURN",
        title: "Kembali ke Kaimana",
        description: "Mengakhiri perjalanan wisata dan kembali menuju Kaimana."
    }
];

function Timeline({ items }) {
    return (
        <div className="itinerary-timeline">
            {items.map((item, index) => (
                <div className="timeline-item" key={`${item.time}-${index}`}>
                    <div className="timeline-marker">
                        <span>{String(index + 1).padStart(2, "0")}</span>
                    </div>

                    <div className="timeline-content">
                        <span className="timeline-time">{item.time}</span>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}

function ItineraryDropdown({
    packageNumber,
    title,
    items,
    isOpen,
    onToggle
}) {
    const panelId = `itinerary-panel-${packageNumber}`;

    return (
        <div className={`itinerary-block ${isOpen ? "is-open" : ""}`}>
            <button
                type="button"
                className="itinerary-dropdown-trigger"
                onClick={onToggle}
                aria-expanded={isOpen}
                aria-controls={panelId}
            >
                <div className="itinerary-package-heading">
                    <div>
                        <span>TRAVEL PLANS {packageNumber}</span>
                        <h3>{title}</h3>
                        <small>{items.length} aktivitas perjalanan</small>
                    </div>
                </div>

                <span className="itinerary-dropdown-icon">
                    <ChevronDown size={22} />
                </span>
            </button>

            {isOpen && (
                <div
                    className="itinerary-dropdown-content"
                    id={panelId}
                >
                    <Timeline items={items} />
                </div>
            )}
        </div>
    );
}

function Itinerary() {
    const [openPackage, setOpenPackage] = useState(null);

    const togglePackage = (packageNumber) => {
        setOpenPackage((current) =>
            current === packageNumber ? null : packageNumber
        );
    };

    return (
        <section className="itinerary-section" id="itinerary">
            <div className="itinerary-container">
                <div className="itinerary-heading">
                    <span className="section-label">
                        YOUR TRAVEL EXPERIENCE
                    </span>

                    <h2>
                        Every Journey Has
                        <span> Its Own Story.</span>
                    </h2>

                    <p>
                        Temukan pengalaman perjalanan menjelajahi keindahan
                        Pulau Triton bersama AERAVA.
                    </p>
                </div>

                <ItineraryDropdown
                    packageNumber="01"
                    title="Explore Triton — 2 Hari 1 Malam"
                    items={itineraryTwoDays}
                    isOpen={openPackage === "01"}
                    onToggle={() => togglePackage("01")}
                />

                <ItineraryDropdown
                    packageNumber="02"
                    title="Explore Triton — 1 Hari"
                    items={itineraryOneDay}
                    isOpen={openPackage === "02"}
                    onToggle={() => togglePackage("02")}
                />
            </div>
        </section>
    );
}

export default Itinerary;
