import { getImageUrl } from '@/utils/formatPrice';

export const heroSlides = [
  {
    title: 'Fresh Groceries\nDelivered.',
    eyebrow: 'FARM-FRESH FAVORITES, EVERY DAY',
    text: 'Fresh food. Fair prices. All your daily essentials, delivered right to your door.',
    category: 'Groceries',
    image: '/images/grocery-hero.jpg',
    offer: 'Fresh finds from $1.99',
  },
  {
    title: 'New Fashion\nCollection.',
    eyebrow: 'YOUR NEW SEASON STARTS HERE',
    text: 'Effortless layers, beautiful textures and everyday pieces made for you.',
    category: 'Clothes',
    image: getImageUrl('photo-1445205170230-053b83016050', 1600),
    offer: 'New season fashion',
  },
  {
    title: 'Latest Electronics.\nBetter Deals.',
    eyebrow: 'SMART UPGRADES, EVERY DAY',
    text: 'Meet your next upgrade. Discover smart essentials at even smarter prices.',
    category: 'Electronics',
    image: getImageUrl('photo-1498049794561-7780e7231661', 1600),
    offer: 'Discover your next upgrade',
  },
];

export const trustBadges = [
  {
    icon: 'truck',
    title: 'Fast, reliable delivery',
    subtitle: 'At your door, on your schedule',
  },
  {
    icon: 'leaf',
    title: 'Freshness guaranteed',
    subtitle: 'Handpicked quality, every time',
  },
  {
    icon: 'shield',
    title: 'Safe & secure payment',
    subtitle: 'Pay your way, with confidence',
  },
  {
    icon: 'headphones',
    title: 'Here for you, 24/7',
    subtitle: 'Friendly help when you need it',
  },
];

export const dualPromoCards = [
  {
    title: 'New season. New favorites.',
    text: 'Discover the fashion edit',
    category: 'Clothes',
  },
  {
    title: 'Smart tech. Smarter prices.',
    text: 'Explore our latest electronics',
    category: 'Electronics',
  },
];

export const featuredSections = {
  Clothes: {
    name: 'Clothes',
    title: 'A fresh take on your everyday.',
    copy: 'New season textures. Effortless silhouettes. Find your own kind of style.',
    rowTitle: 'Fashion & Clothes',
  },
  Electronics: {
    name: 'Electronics',
    title: 'Small upgrades. Big possibilities.',
    copy: 'Discover phones, laptops and audio that keep your world connected.',
    rowTitle: 'Electronics',
  },
  Furniture: {
    name: 'Furniture',
    title: 'Home is your favorite place.',
    copy: 'Beautifully made furniture for the way you live, work and unwind.',
    rowTitle: 'Furniture & Home',
  },
  Groceries: {
    name: 'Groceries',
    title: 'Fresh food. Feel-good living.',
    copy: 'From farm-fresh produce to pantry favorites. Goodness for the whole family.',
    rowTitle: 'Fresh Groceries',
  },
};
