import { Bike } from "@/lib/types";

export const showroom = {
  name: "Bullet Raja Udaipur",
  city: "Udaipur, Rajasthan",
  phone: "+91 98765 43210",
  whatsappNumber: process.env.NEXT_PUBLIC_SHOWROOM_PHONE || "919876543210",
  address:
    "Near Sukher Bypass, Airport Road, Udaipur, Rajasthan 313001",
  hours: "Mon - Sat: 9:30 AM - 7:30 PM"
};

export const fallbackBikes: Bike[] = [
  {
    id: "1",
    name: "Classic 350",
    slug: "classic-350",
    tagline: "Timeless silhouette, effortless city and highway comfort.",
    price: 193080,
    engine_cc: 349,
    power: "20.2 BHP",
    torque: "27 Nm",
    top_speed: "114 km/h",
    hero_image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1529429612778-606e42d1ec52?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=1200&q=80"
    ],
    description:
      "The Classic 350 blends heritage metalwork, a relaxed riding triangle, and refined J-series power for riders who want presence without sacrificing everyday usability.",
    featured: true
  },
  {
    id: "2",
    name: "Meteor 350",
    slug: "meteor-350",
    tagline: "Easy cruiser ergonomics with long-mile confidence.",
    price: 205900,
    engine_cc: 349,
    power: "20.2 BHP",
    torque: "27 Nm",
    top_speed: "112 km/h",
    hero_image:
      "https://images.unsplash.com/photo-1611242320536-f12d3541249b?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613214149922-f1809c99b414?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1616789916437-bbf724d10f1e?auto=format&fit=crop&w=1200&q=80"
    ],
    description:
      "Built for open roads, the Meteor 350 offers a planted feel, Tripper-ready touring practicality, and Royal Enfield styling that always arrives with intent."
  },
  {
    id: "3",
    name: "Hunter 350",
    slug: "hunter-350",
    tagline: "Urban agility sharpened with playful road manners.",
    price: 149900,
    engine_cc: 349,
    power: "20.2 BHP",
    torque: "27 Nm",
    top_speed: "114 km/h",
    hero_image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1471479917193-f00955256257?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1200&q=80"
    ],
    description:
      "Compact, responsive, and ideal for Udaipur streets, the Hunter 350 brings youthful energy without losing Royal Enfield's unmistakable road character."
  }
];

export const uspItems = [
  "Official Royal Enfield consultation and showroom guidance",
  "Fast-track test ride scheduling and lead management",
  "Workshop booking support for routine service and repairs",
  "Finance, accessories, and trade-in enquiry collection"
];
