
import {
  Ship,
  Utensils,
  BedDouble,
  Camera,
  Waves,
  Coffee,
  UserRound,
  LifeBuoy,
  Sunrise,
} from "lucide-react";

const facilities = [
  {
    icon: Ship,
    title: "Speedboat Trip",
    description: "Transportasi speedboat Kaimana–Triton pulang pergi.",
  },
  {
    icon: Utensils,
    title: "Meals",
    description: "Makan sesuai fasilitas yang tercantum pada paket wisata.",
  },
  {
    icon: BedDouble,
    title: "Homestay",
    description: "Akomodasi menginap untuk paket wisata 2 hari 1 malam.",
  },
  {
    icon: Camera,
    title: "Photo & Video",
    description: "Dokumentasi foto dan video selama perjalanan.",
  },
  {
    icon: Waves,
    title: "Snorkeling Equipment",
    description: "Peralatan snorkeling tersedia jika dibutuhkan.",
  },
  {
    icon: Coffee,
    title: "Afternoon Coffee",
    description: "Kopi atau teh sore sambil menikmati sunset.",
  },
  {
    icon: UserRound,
    title: "Local Tour Guide",
    description: "Didampingi pemandu wisata lokal.",
  },
  {
    icon: LifeBuoy,
    title: "Life Jackets",
    description: "Pelampung untuk perjalanan wisata satu hari.",
  },
];

export default function Facilities() {
  return (
    <section className="facilities-section" id="facilities">
      <div className="facilities-container">

        <div className="facilities-heading">
          <span className="section-eyebrow">
            <Sunrise size={15} />
            TRAVEL COMFORT
          </span>

          <h2>
            Everything You Need
            <br />
            for Your <span>Journey.</span>
          </h2>

          <p>
            Nikmati perjalanan wisata bersama AERAVA
            dengan fasilitas yang telah disiapkan sesuai
            pilihan paket perjalanan Anda.
          </p>
        </div>

        <div className="facilities-grid">
          {facilities.map((item) => {
            const Icon = item.icon;

            return (
              <div className="facility-card" key={item.title}>
                <div className="facility-icon">
                  <Icon size={24} strokeWidth={1.7} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            );
          })}
        </div>

        <div className="facilities-note">
          <span>*</span>
          Fasilitas yang diterima mengikuti ketentuan masing-masing paket wisata.
        </div>

      </div>
    </section>
  );
}
