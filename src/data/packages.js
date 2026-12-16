export const tourPackages = [
  {
    id: 1,
    slug: "explore-triton-2d1n",
    name: "Explore Triton",
    location: "Kaimana, Papua Barat",
    duration: "2 Hari 1 Malam",
    price: 3500000,
    minimumParticipants: 4,
    image: "/images/packages/triton-2d1n.jpg",
    badge: "MOST POPULAR",
    description:
      "Nikmati pengalaman menjelajahi Gugusan Pulau Triton, snorkeling, dan menginap di Homestay AERAVA.",
    itinerary: [
      {
        title: "Kaimana → Pulau Triton",
        description: "Berangkat dari Kaimana menuju Pulau Triton.",
      },
      {
        title: "Spot foto-foto di Gugusan Pulau Triton",
        description:
          "Nikmati keindahan gugusan pulau Triton dengan pemandangan yang memukau.",
      },
      {
        title: "Tangga-tangga Pulau Triton",
        description:
          "Jelajahi keindahan dari atas puncak pulau.",
      },
      {
        title: "Makan siang di Homestay AERAVA",
        description:
          "Nikmati hidangan lezat khas lokal di Homestay AERAVA.",
      },
      {
        title: "Istirahat atau snorkeling di seputaran Homestay AERAVA",
        description:
          "Bersantai dan nikmati keindahan bawah laut yang jernih.",
      },
      {
        title: "Coffee atau teh sore sambil menikmati sunset",
        description:
          "Nikmati suasana sore yang menenangkan dengan pemandangan sunset yang indah.",
      },
      {
        title: "Makan malam di Homestay AERAVA",
        description: "Cicipi hidangan malam khas lokal.",
      },
      {
        title: "Istirahat malam",
        description: "Nikmati suasana nyaman di homestay.",
      },
      {
        title: "Sarapan pagi",
        description: "Awali hari dengan sarapan lezat.",
      },
      {
        title: "Kembali ke Kaimana",
        description: "Perjalanan pulang dengan kenangan indah.",
      },
    ],
    facilities: [
      "Speedboat Kaimana – Triton (PP)",
      "Makan siang & makan malam di Homestay AERAVA",
      "Homestay (penginapan)",
      "Dokumentasi (foto & video)",
      "Alat snorkeling (jika diperlukan)",
      "Coffee/Teh sore sambil menikmati sunset",
      "Pemandu wisata lokal",
      "Sarapan pagi",
    ],
  },
  {
    id: 2,
    slug: "explore-triton-1-day",
    name: "Explore Triton",
    location: "Kaimana, Papua Barat",
    duration: "1 Hari",
    price: 1500000,
    minimumParticipants: 6,
    image: "/images/packages/triton-1day.jpg",
    badge: "ONE DAY TRIP",
    description:
      "Jelajahi keindahan Pulau Triton dalam perjalanan satu hari bersama AERAVA.",
    itinerary: [
      {
        title: "Kaimana → Pulau Triton",
        description: "Berangkat dari Kaimana menuju Pulau Triton.",
      },
      {
        title: "Spot foto-foto di Gugusan Pulau Triton",
        description:
          "Nikmati keindahan gugusan pulau Triton dengan pemandangan yang memukau.",
      },
      {
        title: "Tangga-tangga Pulau Triton",
        description:
          "Jelajahi keindahan dari atas puncak pulau.",
      },
      {
        title: "Makan siang di Homestay AERAVA",
        description:
          "Nikmati hidangan lezat khas lokal di Homestay AERAVA.",
      },
      {
        title: "Istirahat atau snorkeling di seputaran Homestay AERAVA",
        description:
          "Bersantai dan nikmati keindahan bawah laut yang jernih.",
      },
      {
        title: "Kembali ke Kaimana",
        description: "Perjalanan pulang dengan kenangan indah.",
      },
    ],
    facilities: [
      "Speedboat Kaimana – Triton (PP)",
      "Makan siang di Homestay AERAVA",
      "Alat snorkeling (jika diperlukan)",
      "Dokumentasi (foto & video)",
      "Pemandu wisata lokal",
      "Pelampung",
    ],
  },
];

export const formatRupiah = (amount) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
