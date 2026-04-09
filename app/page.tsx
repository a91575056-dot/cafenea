import { VelouraSite } from "@/components/veloura/veloura-site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "Veloura Coffee House",
  image:
    "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1600&q=80",
  description: "Modern artisan coffee shop in Berlin focused on crafted espresso moments.",
  slogan: "Crafted Moments. Perfect Coffee.",
  telephone: "+49 30 8745 9221",
  email: "hello@veloura.coffee",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rosenthaler Strasse 37",
    addressLocality: "Berlin",
    postalCode: "10178",
    addressCountry: "DE",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "08:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday"],
      opens: "08:00",
      closes: "18:00",
    },
  ],
  url: "https://veloura.coffee",
  servesCuisine: ["Coffee", "Pastries"],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <VelouraSite />
    </>
  );
}
