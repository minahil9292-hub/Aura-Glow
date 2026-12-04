export const site = {
  name: "Aura Glow",
  contact: {
    address: "Kamalia, Punjab, Pakistan",
    phone: "+92 300 0000000",
    email: "hello@auraglow.example",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=30.6642944,73.1086848",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=30.6642944,73.1086848&z=15&output=embed",
    coordinates: { lat: 30.6642944, lng: 73.1086848 },
  },
  openingHours: [
    { day: "Monday - Friday", time: "9:00 AM - 7:00 PM" },
    { day: "Saturday", time: "10:00 AM - 5:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    x: "https://x.com",
    youtube: "https://youtube.com",
    linkedin: "https://linkedin.com",
  },
} as const;

export type Site = typeof site;