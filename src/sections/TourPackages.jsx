import {
  ArrowUpRight,
  Clock3,
  Users,
  CheckCircle2,
  MapPin,
} from "lucide-react";

import { tourPackages, formatRupiah } from "../data/packages";

export default function TourPackages() {
  return (
    <section className="packages section-padding" id="packages">
      <div className="section-container">
        <div className="packages-heading">
          <div>
            <span className="section-eyebrow">
              <MapPin size={15} />
              EXPLORE WITH AERAVA
            </span>

            <h2 className="section-title">
              Find Your Perfect
              <br />
              <span>Island Escape.</span>
            </h2>
          </div>

          <p className="section-description">
            Pilih pengalaman perjalanan yang sesuai
            dengan waktu dan petualangan yang ingin
            Anda nikmati di Teluk Triton.
          </p>
        </div>

        <div className="package-list">
          {tourPackages.map((item, index) => (
            <article className="package-card" key={item.id}>
              <div className="package-image">
                <img src={item.image} alt={item.name} />

                <span className="package-badge">
                  {item.badge}
                </span>

                <span className="package-number">
                  0{index + 1}
                </span>
              </div>

              <div className="package-content">
                <div className="package-meta">
                  <span>
                    <Clock3 size={15} />
                    {item.duration}
                  </span>

                  <span>
                    <Users size={15} />
                    Min. {item.minimumParticipants} orang
                  </span>
                </div>

                <h3>{item.name}</h3>

                <p className="package-location">
                  <MapPin size={14} />
                  {item.location}
                </p>

                <p className="package-description">
                  {item.description}
                </p>

                <div className="package-facilities">
                  <h4>Yang termasuk:</h4>

                  <div className="facility-preview">
                    {item.facilities.slice(0, 4).map((facility) => (
                      <span key={facility}>
                        <CheckCircle2 size={15} />
                        {facility}
                      </span>
                    ))}
                  </div>

                  <p className="facility-count">
                    + {item.facilities.length - 4} fasilitas lainnya
                  </p>
                </div>

                <div className="package-footer">
                  <div>
                    <span className="price-label">
                      Mulai dari
                    </span>

                    <strong>
                      {formatRupiah(item.price)}
                    </strong>

                    <span className="price-unit">
                      / orang
                    </span>
                  </div>

                  <a
                    href="#booking"
                    className="package-book"
                    aria-label={`Booking ${item.name} ${item.duration}`}
                  >
                    <ArrowUpRight size={20} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="package-note">
          <span>*</span>
          Harga dan ketentuan peserta mengikuti informasi
          paket resmi AERAVA.
        </div>
      </div>
    </section>
  );
}
