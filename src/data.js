import tour1 from "./images/tour-1.jpeg";
import tour2 from "./images/tour-2.jpeg";
import tour3 from "./images/tour-3.jpeg";

export const pageLinks = [
  { id: 1, href: "#home", text: "home" },
  { id: 2, href: "#about", text: "about" },
  { id: 3, href: "#services", text: "services" },
  { id: 4, href: "#tours", text: "tours" },
];

export const socialLinks = [
  { id: 1, href: "https://www.facebook.com", icon: "fab fa-facebook" },
  { id: 2, href: "https://www.twitter.com", icon: "fab fa-twitter" },
  { id: 3, href: "https://www.instagram.com", icon: "fab fa-instagram" },
];

export const services = [
  {
    id: 1,
    icon: "fas fa-wallet fa-fw",
    title: "best value",
    text: "We offer competitive pricing with no hidden fees. Every package includes accommodation, guided tours, and local transport.",
  },
  {
    id: 2,
    icon: "fas fa-map-marked-alt fa-fw",
    title: "expert guides",
    text: "Our local guides bring destinations to life with insider knowledge, ensuring an authentic and unforgettable experience.",
  },
  {
    id: 3,
    icon: "fas fa-shield-alt fa-fw",
    title: "safe travels",
    text: "Your safety is our top priority. All tours are fully insured and our 24/7 support team is always just a call away.",
  },
];

export const tours = [
  {
    id: 1,
    image: tour1,
    date: "June 15th, 2025",
    title: "Tibet Adventure",
    info: "Journey to the roof of the world and explore ancient monasteries, vast plateaus, and stunning Himalayan scenery on this once-in-a-lifetime expedition.",
    location: "Lhasa, Tibet",
    duration: 8,
    cost: 2499,
  },
  {
    id: 2,
    image: tour2,
    date: "August 10th, 2025",
    title: "Best of Java",
    info: "From the volcanic peaks of Bromo to the ancient temples of Borobudur, discover the rich culture and dramatic landscapes of Indonesia's most iconic island.",
    location: "Yogyakarta, Indonesia",
    duration: 10,
    cost: 1899,
  },
  {
    id: 3,
    image: tour3,
    date: "September 20th, 2025",
    title: "Explore Hong Kong",
    info: "Experience the electric energy of one of Asia's most dynamic cities — world-class cuisine, stunning harbours, and a fascinating blend of East and West.",
    location: "Hong Kong",
    duration: 5,
    cost: 1599,
  },
];
