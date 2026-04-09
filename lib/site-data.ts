export type NavigationLink = {
  id: string;
  label: string;
};

export type MenuItem = {
  name: string;
  description: string;
  price: string;
  image: string;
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
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "menu", label: "Menu" },
  { id: "gallery", label: "Gallery" },
  { id: "testimonials", label: "Reviews" },
  { id: "visit", label: "Visit" },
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
      },
      {
        name: "Cortado 74",
        description: "Balanced espresso with silky microfoam and caramel notes.",
        price: "EUR 4.20",
        image:
          "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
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
      },
      {
        name: "Veloura Tonka Cold Brew",
        description: "18-hour cold brew with tonka bean cream and citrus peel.",
        price: "EUR 6.20",
        image:
          "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80",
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
      },
      {
        name: "Pistachio Cardamom Roll",
        description: "Soft brioche, pistachio praline, and warm cardamom spice.",
        price: "EUR 4.90",
        image:
          "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=900&q=80",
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
