import { BookOpen, Compass, GraduationCap, Sparkles, Star } from 'lucide-react'
import zodiacWheel from '../assets/images/make-the-zodiac-symbols-20-30--bolder--add-tiny-st_(2).png'
import guruPortrait from '../assets/images/poojan_arun_ji_b58a123ff7.webp'
import soulReport from '../assets/images/pandit_jixsoul_report_d2fbc65e79.webp'
import careerReport from '../assets/images/career_1_d6d550841a.webp'
import kundliReport from '../assets/images/rudraksh_497926a0b9.webp'
import rudrabhishek from '../assets/images/rudraksh_497926a0b9.webp'

export { zodiacWheel }

export const heroSlides = [
  {
    id: 'soul-purpose',
    eyebrow: 'Vedic Astrology & Spiritual Guidance',
    title: 'A deeper understanding of your life',
    accent: 'begins here',
    description: 'Refined Vedic insights designed to guide your decisions.',
    primaryLabel: 'Book a consultation',
    secondaryLabel: 'Explore your reports',
    image: guruPortrait,
    imageAlt: 'MySoul spiritual guide offering Vedic astrology guidance',
    icon: Sparkles,
    imageClass: 'hero-character',
    cards: [
      { value: '53+', label: 'Years of Legacy' },
      { value: '2L+', label: 'Consultations Completed' },
      { value: '98%', label: 'Positive Feedback' },
    ],
  },
  {
    id: 'soul-purpose-report',
    eyebrow: 'Newly launched',
    title: 'Meet the self you have always sensed, but never truly known.',
    accent: '',
    description: 'A personalized report that brings your finance, career, health, love, and next steps into focus.',
    primaryLabel: 'Review my Soul Purpose',
    secondaryLabel: 'Book a consultation',
    image: soulReport,
    imageAlt: 'Soul Purpose report presented by a spiritual guide',
    icon: Star,
    imageClass: 'hero-character hero-report',
    cards: [],
  },
  {
    id: 'career-clarity',
    eyebrow: 'Direction for what comes next',
    title: 'Let your planets reveal your path to success.',
    accent: '',
    description: 'Understand your strengths, timing, and possibilities with a considered career reading built around your birth chart.',
    primaryLabel: 'Explore career reports',
    secondaryLabel: 'Meet our astrologers',
    image: careerReport,
    imageAlt: 'MySoul career success report',
    icon: Compass,
    imageClass: 'hero-book hero-career',
    cards: [],
  },
  {
    id: 'kundli-guidance',
    eyebrow: 'Wisdom you can live by',
    title: 'Your birth chart is a map to a more intentional life.',
    accent: '',
    description: 'Discover the patterns, strengths, and timing that make your journey uniquely yours.',
    primaryLabel: 'Discover your Kundli',
    secondaryLabel: 'See how it works',
    image: kundliReport,
    imageAlt: 'Personalized Kundli guidance report',
    icon: GraduationCap,
    imageClass: 'hero-book hero-kundli',
    cards: [],
  },
  {
    id: 'rudrabhishek',
    eyebrow: 'Sacred rituals, personal guidance',
    title: 'Make space for blessings, clarity, and a fresh beginning.',
    accent: '',
    description: 'Connect with timeless spiritual practice through thoughtful guidance for the life you are building.',
    primaryLabel: 'Explore Rudrabhishek',
    secondaryLabel: 'Book a consultation',
    image: rudrabhishek,
    imageAlt: 'Rudrabhishek spiritual guidance and sacred offerings',
    icon: BookOpen,
    imageClass: 'hero-character hero-ritual',
    cards: [
      { value: '53+', label: 'Years of Legacy' },
      { value: 'Shiva', label: 'Blessings' },
      { value: 'Trusted', label: 'Guidance' },
    ],
  },
]
