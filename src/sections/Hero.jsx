import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  MapPin,
  MessageCircle,
  Search,
} from "lucide-react";

const experiences = {
  "one-day": {
    name: "Explore Triton — 1 Day",
    price: "Rp1.500.000",
    unit: "per person",
    target: "#packages",
    action: "Explore Packages",
  },
  "two-days": {
    name: "Explore Triton — 2 Days 1 Night",
    price: "Rp3.500.000",
    unit: "per person",
    target: "#packages",
    action: "Explore Packages",
  },
  homestay: {
    name: "AERAVA Homestay",
    price: "Rp2.500.000",
    unit: "per night",
    target: "#homestay",
    action: "Explore Homestay",
  },
};

export default function Hero() {
  const [selectedExperience, setSelectedExperience] =
    useState("two-days");

  const selected = experiences[selectedExperience];

  return (
    <section className="hero" id="home">
      <div className="hero-image" />
      <div className="hero-overlay" />

      <div className="hero-content">
        <div className="hero-copy">
          <span className="hero-eyebrow">
            <MapPin size={15} />
            KAIMANA · PAPUA BARAT
          </span>

          <h1>
            Discover the
            <br />
            Beauty of
            <br />
            <span>Triton Bay.</span>
          </h1>

          <p>
            Escape to a hidden paradise. Experience the
            breathtaking islands, crystal-clear waters,
            and unforgettable hospitality of AERAVA.
          </p>

          <div className="hero-actions">
            <a href="#packages" className="btn-primary">
              Explore Packages
              <ArrowDown size={17} />
            </a>

            <a href="#booking" className="btn-outline">
              <MessageCircle size={17} />
              Book Your Trip
            </a>
          </div>

          <div className="hero-caption">
            <span />
            THE HIDDEN PARADISE OF EASTERN INDONESIA
          </div>
        </div>

        <div className="hero-finder">
          <div className="finder-top">
            <div className="finder-icon">
              <Search size={20} />
            </div>
            <span>AERAVA EXPERIENCE</span>
          </div>

          <div className="finder-heading">
            <span>YOUR JOURNEY STARTS HERE</span>
            <h2>
              Find Your <em>Escape.</em>
            </h2>
            <p>
              Discover the perfect experience for your
              next adventure in Triton Bay.
            </p>
          </div>

          <div className="finder-field">
            <label htmlFor="experience-select">
              Choose Your Experience
            </label>

            <select
              id="experience-select"
              value={selectedExperience}
              onChange={(event) =>
                setSelectedExperience(event.target.value)
              }
            >
              <option value="one-day">
                Explore Triton — 1 Day
              </option>
              <option value="two-days">
                Explore Triton — 2 Days 1 Night
              </option>
              <option value="homestay">
                AERAVA Homestay
              </option>
            </select>
          </div>

          <div className="finder-price">
            <span>EXPERIENCE PRICE</span>
            <strong>{selected.price}</strong>
            <small>{selected.unit}</small>
          </div>

          <a href={selected.target} className="finder-submit">
            {selected.action}
            <ArrowRight size={18} />
          </a>

          <div className="finder-note">
            <MapPin size={14} />
            <span>Discover the beauty of Kaimana, Papua Barat</span>
          </div>
        </div>
      </div>
    </section>
  );
}