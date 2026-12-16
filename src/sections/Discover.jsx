import { ArrowUpRight, MapPin } from "lucide-react";

const experiences = [
  {
    number: "01",
    title: "Gugusan Pulau Triton",
    description:
      "Nikmati pemandangan gugusan pulau Triton yang memukau.",
    image: "/images/gallery/pulau-triton.jpg",
    className: "experience-large",
  },
  {
    number: "02",
    title: "Tangga-tangga Pulau Triton",
    description:
      "Jelajahi keindahan dari atas puncak pulau.",
    image: "/images/gallery/tangga-triton.jpg",
    className: "",
  },
  {
    number: "03",
    title: "Snorkeling",
    description:
      "Nikmati pengalaman snorkeling di sekitar Homestay AERAVA.",
    image: "/images/gallery/snorkeling.jpg",
    className: "",
  },
];

export default function Discover() {
  return (
    <section className="discover section-padding" id="destinations">
      <div className="section-container">
        <div className="discover-heading">
          <div>
            <span className="section-eyebrow">
              <MapPin size={15} />
              THE BEAUTY OF KAIMANA
            </span>

            <h2 className="section-title">
              A Hidden Paradise
              <br />
              <span>Waiting to Be Explored.</span>
            </h2>
          </div>

          <p className="section-description">
            Temukan pesona alam Teluk Triton, Kaimana.
            Dari gugusan pulau yang menakjubkan hingga
            pengalaman menikmati keindahan bawah laut
            bersama AERAVA.
          </p>
        </div>

        <div className="experience-grid">
          {experiences.map((item) => (
            <article
              className={`experience-card ${item.className}`}
              key={item.number}
            >
              <img src={item.image} alt={item.title} />

              <div className="experience-overlay">
                <span>{item.number} / 03</span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <ArrowUpRight size={23} />
              </div>
            </article>
          ))}
        </div>

        <div className="discover-bottom">
          <span>EXPLORE THE BEAUTY OF TRITON BAY</span>
          <span>KAIMANA · PAPUA BARAT</span>
        </div>
      </div>
    </section>
  );
}
