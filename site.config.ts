import type { SiteConfig } from "@/lib/types";

/**
 * ─────────────────────────────────────────────────────────────
 *  CRK Solutions demo: ALL salon content lives in this file.
 *  Glow Studio Salon is a FICTIONAL men's salon in DHA, Karachi,
 *  made to show salon owners what we can build.
 * ─────────────────────────────────────────────────────────────
 */

const img = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

// Every half hour from 12:00 PM to 10:30 PM.
const timeSlots = Array.from({ length: 22 }, (_, i) => {
  const mins = 12 * 60 + i * 30;
  return `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
});

const siteConfig: SiteConfig = {
  type: "salon", // "restaurant" | "cafe" | "salon"
  name: "Glow Studio Salon",
  tagline: "Sharp cuts, classic shaves & men's grooming in DHA",
  url: "https://glow-studio-salon.vercel.app",
  locality: "DHA Phase 5, Karachi",

  colors: {
    primary: "#c9a44c",
    primaryText: "#0c0b09",
    accent: "#e3c470",
    background: "#0c0b09",
    surface: "#16130f",
    text: "#f3ecdc",
  },

  seo: {
    title: "Glow Studio Salon | Men's Salon & Barber in DHA, Karachi",
    description:
      "Premium men's salon in DHA Phase 5, Karachi. Haircuts, skin fades, hot towel shaves, beard styling, facials and grooming packages. See prices in PKR and book your appointment online.",
    keywords: [
      "men's salon DHA Karachi",
      "barber Karachi",
      "beard styling Karachi",
      "hot towel shave Karachi",
      "men's facial Karachi",
      "groom package Karachi",
    ],
  },

  hero: {
    heading: "Look sharp. Feel your best.",
    subheading:
      "Precision haircuts, hot towel shaves, beard styling and facials by experienced barbers, in a calm black-and-gold studio in DHA.",
    image: img("1585747860715-2ba37e788b70", 1920),
    primaryButton: "See services & prices",
    secondaryButton: "Book appointment",
  },

  about: {
    heading: "A gentleman's studio, made for Karachi",
    paragraphs: [
      "Glow Studio Salon was built for men who want a great cut without the wait. Book your slot online, walk in on time and leave looking your best.",
      "Every visit starts with a short consultation, so your barber understands your hair, your beard and your style. We use clean, sterilised tools for every client and premium products that suit Karachi's heat and humidity.",
    ],
    image: img("1512690459411-b9245aed614b", 1200),
    highlights: ["Online booking", "Sterilised tools", "Air-conditioned studio", "Groom packages"],
  },

  menu: {
    heading: "Services & prices",
    intro: "All prices in PKR. Final price may vary with hair length and products used.",
    categories: [
      {
        name: "Hair",
        items: [
          { name: "Haircut", price: 1200, description: "Consultation, wash, cut & style", tag: "Popular" },
          { name: "Skin Fade", price: 1500, description: "Zero fade with sharp line-up" },
          { name: "Kids Haircut", price: 800, description: "Under 12 years" },
          { name: "Hair Wash & Blow-dry", price: 600 },
          { name: "Hair Colour", price: 2500, priceNote: "from", description: "Grey coverage or full colour" },
          { name: "Keratin / Protein Treatment", price: 6000, priceNote: "from", description: "Smooth, frizz-free hair for weeks" },
        ],
      },
      {
        name: "Shaving",
        items: [
          { name: "Classic Shave", price: 600, description: "Straight razor with fresh blade" },
          { name: "Royal Hot Towel Shave", price: 1000, description: "Hot towels, pre-shave oil & cooling balm", tag: "Signature" },
          { name: "Head Shave", price: 900 },
        ],
      },
      {
        name: "Beard",
        items: [
          { name: "Beard Trim", price: 600, description: "Even length, neat neckline" },
          { name: "Beard Shape-up & Line-up", price: 800, description: "Clean cheek and neck lines with razor finish" },
          { name: "Beard Colour", price: 1500 },
        ],
      },
      {
        name: "Style Beard",
        items: [
          { name: "Beard Styling & Design", price: 1200, description: "Custom shape to suit your face", tag: "Popular" },
          { name: "Beard Spa", price: 1500, description: "Wash, softening mask, hot towel & oil" },
          { name: "Moustache Styling", price: 500 },
        ],
      },
      {
        name: "Facial",
        items: [
          { name: "Express Clean-up", price: 1800, description: "30 minutes, cleanse & scrub" },
          { name: "Charcoal Deep-clean Facial", price: 3000, description: "For oily skin and blackheads" },
          { name: "Brightening Facial", price: 3500, description: "Removes sun tan and dullness" },
          { name: "Gold Facial", price: 5000, tag: "Premium" },
        ],
      },
      {
        name: "Men's Grooming",
        items: [
          { name: "Manicure", price: 1500 },
          { name: "Pedicure", price: 2000 },
          { name: "Head & Shoulder Massage", price: 1200, description: "20 minutes with warm oil" },
          { name: "Eyebrow Threading", price: 300 },
          { name: "Glow Signature Package", price: 5500, description: "Haircut, beard styling, brightening facial & massage", tag: "Best value" },
          { name: "Dulha (Groom) Package", price: 15000, priceNote: "from", description: "Full grooming before your big day. Call us to plan it" },
        ],
      },
    ],
    footnote: "Walk-ins welcome, but booked clients are served first.",
  },

  gallery: [
    { src: img("1503951914875-452162b0f3f1"), alt: "Barber giving a close razor shave" },
    { src: img("1621605815971-fbc98d665033"), alt: "Barber tools, clippers and grooming products" },
    { src: img("1567894340315-735d7c361db0"), alt: "Barber shaping a client's hairline" },
    { src: img("1532710093739-9470acff878f"), alt: "Beard being trimmed with a brush and razor" },
    { src: img("1599351431202-1e0f0137899a"), alt: "Detailed beard line-up with a razor" },
    { src: img("1622287162716-f311baa1a2b8"), alt: "Barber styling a client's hair" },
  ],

  beforeAfter: {
    heading: "Before & after",
    intro: "A fresh cut and a well-shaped beard change everything.",
    items: [
      {
        title: "Beard styling",
        before: img("1552058544-f2b08422138a", 700),
        after: img("1506794778202-cad84cf45f1d", 700),
        caption: "Beard Styling & Design + Beard Spa",
      },
      {
        title: "Haircut & fade",
        before: img("1590540179852-2110a54f813a", 700),
        after: img("1622296089863-eb7fc530daa8", 700),
        caption: "Skin Fade + Hair Wash & Blow-dry",
      },
      {
        title: "Textured crop",
        before: img("1622286342621-4bd786c2447c", 700),
        after: img("1583195764036-6dc248ac07d9", 700),
        caption: "Haircut + styling",
      },
    ],
    note: "Sample photos for this demo: each pair shows two different models, not real client results. Your own client photos would go here.",
  },

  team: {
    heading: "Meet our barbers",
    intro: "Experienced, friendly and always on time.",
    members: [
      { name: "Ustad Rafiq (sample)", role: "Founder & Master Barber", image: img("1618077360395-f3068be8e001", 600), bio: "18 years with scissors and razor. Classic cuts and royal shaves." },
      { name: "Bilal Ahmed (sample)", role: "Senior Barber", image: img("1500648767791-00dcc994a43e", 600), bio: "Fades, line-ups and modern textured styles." },
      { name: "Hamza Khan (sample)", role: "Beard Specialist", image: img("1519085360753-af0119f7cbe7", 600), bio: "Beard design, shape-ups and beard spa." },
      { name: "Faisal Siddiqui (sample)", role: "Skin & Grooming Expert", image: img("1531427186611-ecfd6d936c79", 600), bio: "Facials, massages and groom packages." },
    ],
  },

  booking: {
    heading: "Book your appointment",
    intro: "Choose a service, date and time. We'll confirm your slot on WhatsApp or by phone.",
    timeSlots,
    // Friday: closed for Jumma prayers, bookings start at 2:30 PM.
    weekdaySlots: { 5: timeSlots.filter((t) => t >= "14:30") },
    maxDaysAhead: 30,
    closedWeekdays: [],
  },

  reviews: [
    { name: "Usman A. (sample)", rating: 5, text: "Best skin fade I've had in Karachi. Booked online, walked in at my time and didn't wait at all.", source: "Demo review" },
    { name: "Daniyal R. (sample)", rating: 5, text: "The royal hot towel shave is worth every rupee. Very clean place and the staff is respectful.", source: "Demo review" },
    { name: "Shahzaib M. (sample)", rating: 5, text: "Hamza shaped my beard perfectly for my brother's wedding. Got so many compliments.", source: "Demo review" },
    { name: "Ali H. (sample)", rating: 4, text: "Great haircut and the brightening facial really helped with sun tan. Gets busy on weekends, so book ahead.", source: "Demo review" },
    { name: "Taha S. (sample)", rating: 5, text: "Took the Dulha package before my shaadi. They planned everything and I looked my best on the day.", source: "Demo review" },
    { name: "Omar F. (sample)", rating: 5, text: "Brought my son for a kids haircut. Patient barber, quick service and fair prices.", source: "Demo review" },
  ],
  reviewsNote: "These are sample reviews written for this demo. The names and reviews are fictional.",

  hours: [
    { day: "Monday", hours: "12:00 PM – 11:00 PM" },
    { day: "Tuesday", hours: "12:00 PM – 11:00 PM" },
    { day: "Wednesday", hours: "12:00 PM – 11:00 PM" },
    { day: "Thursday", hours: "12:00 PM – 11:00 PM" },
    { day: "Friday", hours: "12:00 PM – 12:30 PM, 2:30 PM – 11:00 PM" },
    { day: "Saturday", hours: "12:00 PM – 11:30 PM" },
    { day: "Sunday", hours: "12:00 PM – 11:30 PM" },
  ],

  contact: {
    phone: "+92 300 1234567",
    whatsapp: "923001234567",
    whatsappMessage: "Hi Glow Studio! I'd like to book an appointment.",
    email: "hello@glowstudio.pk",
    address: "Shop 7, Khayaban-e-Ittehad, DHA Phase 5, Karachi",
    mapQuery: "Khayaban-e-Ittehad, DHA Phase 5, Karachi",
  },

  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    tiktok: "https://tiktok.com/",
    googleReviews: "",
  },

  sections: {
    about: true,
    menu: true,
    gallery: true,
    reviews: true,
    hours: true,
    contact: false, // the booking form replaces the contact form on this demo
    beforeAfter: true,
    team: true,
    booking: true,
  },

  credit: true,
  demoNotice: "Demo website. Glow Studio Salon is a fictional salon created by CRK Solutions to show what we can build. Photos are stock images.",
};

export default siteConfig;
