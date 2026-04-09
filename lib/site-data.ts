export type NavigationLink = {
  id: string;
  label: string;
  description: string;
  cue: string;
};

export type MenuItem = {
  name: string;
  description: string;
  price: string;
  image: string;
  badge?: string;
  notes?: string[];
  pairing?: string;
};

export type MenuCategory = {
  title: string;
  items: MenuItem[];
};

export type GalleryImage = {
  src: string;
  alt: string;
};

export type Testimonial = {
  name: string;
  role: string;
  avatar: string;
  review: string;
};

export const navLinks: NavigationLink[] = [
  {
    id: "hero",
    label: "Home",
    description: "Landing experience with brand intro and primary call to actions.",
    cue: "Start here",
  },
  {
    id: "about",
    label: "About",
    description: "Story, atmosphere, and the artisan DNA behind Veloura Coffee House.",
    cue: "Brand story",
  },
  {
    id: "menu",
    label: "Menu",
    description: "Espresso, signature drinks, and pastries curated for daily rituals.",
    cue: "Best sellers",
  },
  {
    id: "gallery",
    label: "Gallery",
    description: "Swipeable visual moments from the bar, cafe interior, and pastries.",
    cue: "Visual mood",
  },
  {
    id: "testimonials",
    label: "Reviews",
    description: "Realistic voices from Berlin professionals, creatives, and regulars.",
    cue: "Social proof",
  },
  {
    id: "visit",
    label: "Visit",
    description: "Location, map, opening hours, and contact details for quick planning.",
    cue: "Plan your visit",
  },
];

export const menuCategories: MenuCategory[] = [
  {
    title: "Espresso",
    items: [
      {
        name: "Velvet Espresso",
        description: "Single-origin Ethiopia, rich crema, dark cocoa finish.",
        price: "EUR 3.40",
        image:
          "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80",
        badge: "Classic",
        notes: ["Single Origin", "Chocolate finish"],
        pairing: "Best with butter croissant",
      },
      {
        name: "Cortado 74",
        description: "Balanced espresso with silky microfoam and caramel notes.",
        price: "EUR 4.20",
        image:
          "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
        badge: "Most Ordered",
        notes: ["Silky microfoam", "Low acidity"],
        pairing: "Pairs with pistachio roll",
      },
      {
        name: "Flat White Atelier",
        description: "Double ristretto, velvety milk, and toasted hazelnut aroma.",
        price: "EUR 4.90",
        image:
          "https://images.unsplash.com/photo-1494314671902-399b18174975?auto=format&fit=crop&w=900&q=80",
        notes: ["Double shot", "Velvet texture"],
        pairing: "Great with almond financier",
      },
      {
        name: "Aeropress Noir",
        description: "Clean body and floral top notes, brewed to order in small batch.",
        price: "EUR 5.10",
        image:
          "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
        notes: ["Filter profile", "Bright finish"],
        pairing: "Perfect with lemon tart",
      },
    ],
  },
  {
    title: "Signature Drinks",
    items: [
      {
        name: "Smoked Maple Latte",
        description: "House maple syrup, smoked sea salt, oat milk art.",
        price: "EUR 5.80",
        image:
          "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=900&q=80",
        badge: "Signature",
        notes: ["Oat milk", "Smoked salt"],
        pairing: "Recommended with cinnamon bun",
      },
      {
        name: "Veloura Tonka Cold Brew",
        description: "18-hour cold brew with tonka bean cream and citrus peel.",
        price: "EUR 6.20",
        image:
          "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80",
        badge: "Barista Choice",
        notes: ["18h extraction", "Citrus twist"],
        pairing: "Try with almond croissant",
      },
      {
        name: "Rose Cardamom Mocha",
        description: "Dark chocolate base, rose essence, cardamom foam finish.",
        price: "EUR 6.60",
        image:
          "https://images.unsplash.com/photo-1509785307050-d4066910ec1e?auto=format&fit=crop&w=900&q=80",
        notes: ["Seasonal blend", "Floral aroma"],
        pairing: "Pairs with orange cake",
      },
      {
        name: "Cascara Tonic",
        description: "Sparkling cascara infusion with orange peel and espresso float.",
        price: "EUR 5.90",
        image:
          "https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=900&q=80",
        notes: ["Refreshing", "Light caffeine"],
        pairing: "Ideal with berry tart",
      },
    ],
  },
  {
    title: "Pastries",
    items: [
      {
        name: "Brown Butter Croissant",
        description: "Flaky laminated dough finished with vanilla bean glaze.",
        price: "EUR 4.50",
        image:
          "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80",
        badge: "Fresh Baked",
        notes: ["All-butter", "Daily bake"],
        pairing: "Best with Velvet Espresso",
      },
      {
        name: "Pistachio Cardamom Roll",
        description: "Soft brioche, pistachio praline, and warm cardamom spice.",
        price: "EUR 4.90",
        image:
          "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=900&q=80",
        badge: "House Favorite",
        notes: ["Soft brioche", "Pistachio praline"],
        pairing: "Great with Cortado 74",
      },
      {
        name: "Burnt Vanilla Cheesecake",
        description: "Caramelized top, creamy center, and subtle tonka bean aroma.",
        price: "EUR 5.40",
        image:
          "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=80",
        notes: ["Creamy texture", "Light vanilla"],
        pairing: "Pairs with Aeropress Noir",
      },
      {
        name: "Miso Caramel Cookie",
        description: "Soft center cookie with sea salt flakes and white miso caramel.",
        price: "EUR 3.90",
        image:
          "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80",
        notes: ["Salted caramel", "Chewy center"],
        pairing: "Perfect with Flat White",
      },
    ],
  },
];

export const galleryImages: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1100&q=80",
    alt: "Barista pouring latte art into a ceramic cup",
  },
  {
    src: "https://images.unsplash.com/photo-1497636577773-f1231844b336?auto=format&fit=crop&w=1100&q=80",
    alt: "Sunlit artisan coffee shop interior with wooden furniture",
  },
  {
    src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1100&q=80",
    alt: "Espresso shot being pulled from a modern coffee machine",
  },
  {
    src: "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?auto=format&fit=crop&w=1100&q=80",
    alt: "Freshly roasted coffee beans in warm natural light",
  },
  {
    src: "https://images.unsplash.com/photo-1481391032119-d89fee407e44?auto=format&fit=crop&w=1100&q=80",
    alt: "Pastries on a marble counter in a boutique cafe",
  },
  {
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1100&q=80",
    alt: "Minimal coffee bar with brass details and cups",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Hanna Kruger",
    role: "Product Designer, Mitte",
    avatar: "https://i.pravatar.cc/100?img=48",
    review:
      "Veloura is where my best client ideas start. The espresso is precise, the atmosphere is calm, and the team always remembers my order.",
  },
  {
    name: "Jonas Falk",
    role: "Software Engineer, Kreuzberg",
    avatar: "https://i.pravatar.cc/100?img=12",
    review:
      "I have tested half of Berlin for flat whites. This one wins on texture, temperature, and consistency every single week.",
  },
  {
    name: "Mina Ortega",
    role: "Creative Director, Prenzlauer Berg",
    avatar: "https://i.pravatar.cc/100?img=25",
    review:
      "The interior feels like a boutique studio and the signature drinks are genuinely original. It is premium without being pretentious.",
  },
  {
    name: "Luca Baum",
    role: "Freelance Strategist, Neukolln",
    avatar: "https://i.pravatar.cc/100?img=69",
    review:
      "Fast Wi-Fi, thoughtful playlists, incredible pastries. It is the one place I can focus for hours and still feel inspired.",
  },
];

export const openingHours = [
  { day: "Monday - Friday", hours: "07:00 - 20:00" },
  { day: "Saturday", hours: "08:00 - 21:00" },
  { day: "Sunday", hours: "08:00 - 18:00" },
];

export const contactInfo = {
  phone: "+49 30 8745 9221",
  email: "hello@veloura.coffee",
  address: "Rosenthaler Strasse 37, 10178 Berlin, Germany",
};
