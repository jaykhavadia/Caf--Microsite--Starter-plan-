export const site = {
  name: process.env.NEXT_PUBLIC_BUSINESS_NAME || "Café Aroma",
  tagline: "Fresh brews, quick bites.",
  description: "Neighbourhood café in Bandra—coffee, bakes, and light meals.",
  phone: process.env.NEXT_PUBLIC_WHATSAPP_PHONE || "91XXXXXXXXXX",
  address: {
    line: process.env.NEXT_PUBLIC_ADDRESS_LINE || "Bandra West, Mumbai",
    city: process.env.NEXT_PUBLIC_CITY || "Mumbai",
    pin: process.env.NEXT_PUBLIC_PIN || "400050",
  },
  map: { 
    placeId: process.env.NEXT_PUBLIC_GOOGLE_MAPS_PLACE_ID || "" 
  },
  social: { 
    instagram: "https://instagram.com/cafe_aroma", 
    googleMaps: "https://maps.google.com/?q=Bandra+West+Mumbai" 
  },
  hours: {
    monday: "8:00 AM - 10:00 PM",
    tuesday: "8:00 AM - 10:00 PM",
    wednesday: "8:00 AM - 10:00 PM",
    thursday: "8:00 AM - 10:00 PM",
    friday: "8:00 AM - 11:00 PM",
    saturday: "8:00 AM - 11:00 PM",
    sunday: "9:00 AM - 9:00 PM",
  },
}
