export interface ProcessStep {
  title: string;
  description: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  image: string;
  longDescription: string[];
  benefits: string[];
  process: ProcessStep[];
  idealFor: string[];
  duration: string;
  faqs: Faq[];
}

const NOTE =
  "Results vary by individual. A specialist will assess your skin during consultation.";

const process: ProcessStep[] = [
  { title: "Consultation", description: "We discuss your skin goals, medical history and expectations." },
  { title: "Skin Analysis", description: "A specialist examines your skin to recommend the right approach." },
  { title: "Treatment", description: "Your personalized session is performed with professional care." },
  { title: "Aftercare", description: "We provide guidance and follow-up to support your recovery." },
];

export const services: Service[] = [
  {
    id: "acne",
    slug: "acne-treatment",
    title: "Acne Treatment",
    description:
      "Targeted solutions to reduce acne, prevent breakouts and restore clear, healthy-looking skin.",
    shortDescription:
      "Targeted solutions to reduce acne, prevent breakouts and restore clear, healthy-looking skin.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
    longDescription: [
      "Acne can affect confidence at any age. Our approach combines a thorough skin assessment with a personalized plan designed to manage breakouts and support clearer-looking skin over time.",
      "A specialist will recommend suitable options based on your skin type and concerns, and explain what to expect. " +
        NOTE,
    ],
    benefits: [
      "Personalized treatment plan",
      "Guidance on managing breakouts",
      "Support for clearer-looking skin",
      "Professional aftercare advice",
    ],
    process,
    idealFor: ["Persistent breakouts", "Congested skin", "Acne-prone skin", "Post-acne concerns"],
    duration: "30-45 min",
    faqs: [
      { question: "How soon will I see results?", answer: "Skin changes gradually. Your specialist will outline a realistic timeline during consultation." },
      { question: "Is the treatment painful?", answer: "Comfort varies by approach. We explain each step and adjust for your comfort." },
      { question: "Can I combine it with other treatments?", answer: "Often yes. A specialist will advise on safe combinations for your skin." },
    ],
  },
  {
    id: "pigmentation",
    slug: "pigmentation-treatment",
    title: "Pigmentation Treatment",
    description:
      "Advanced therapies to fade dark spots, even out skin tone and reveal a luminous complexion.",
    shortDescription:
      "Advanced therapies to fade dark spots, even out skin tone and reveal a luminous complexion.",
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80",
    longDescription: [
      "Uneven tone and dark spots can be challenging. We assess the type and cause of pigmentation before recommending a tailored plan to help even out your complexion.",
      "Your specialist will discuss realistic expectations and aftercare. " + NOTE,
    ],
    benefits: [
      "Assessment of pigmentation type",
      "Tailored brightening approach",
      "Even-looking skin tone support",
      "Sun-care guidance",
    ],
    process,
    idealFor: ["Dark spots", "Uneven skin tone", "Sun-related pigmentation", "Dull complexion"],
    duration: "30-60 min",
    faqs: [
      { question: "Will pigmentation return?", answer: "Sun exposure and other factors can contribute. We provide maintenance and sun-care guidance." },
      { question: "How many sessions are needed?", answer: "It varies by individual. Your specialist will suggest a plan after assessment." },
      { question: "Is it suitable for sensitive skin?", answer: "We adapt the approach to your skin and comfort during consultation." },
    ],
  },
  {
    id: "laser",
    slug: "laser-skin-treatment",
    title: "Laser Skin Treatment",
    description:
      "Precision laser technology to resurface skin, reduce imperfections and stimulate collagen.",
    shortDescription:
      "Precision laser technology to resurface skin, reduce imperfections and stimulate collagen.",
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80",
    longDescription: [
      "Laser-based treatments can help address a range of skin concerns. We begin with a detailed consultation to determine whether laser is appropriate for your skin and goals.",
      "Your specialist explains the process, sensations and aftercare in detail. " + NOTE,
    ],
    benefits: [
      "Precision-based approach",
      "Support for smoother-looking skin",
      "Collagen-supporting care",
      "Detailed aftercare plan",
    ],
    process,
    idealFor: ["Texture concerns", "Fine lines", "Scarring concerns", "Uneven texture"],
    duration: "45-60 min",
    faqs: [
      { question: "Is there downtime?", answer: "Downtime depends on the approach. We explain what to expect before treatment." },
      { question: "Is laser safe for all skin types?", answer: "Suitability varies. A specialist assesses your skin to advise safely." },
      { question: "How should I prepare?", answer: "We provide preparation and sun-avoidance guidance before your session." },
    ],
  },
  {
    id: "hair",
    slug: "hair-removal",
    title: "Hair Removal",
    description:
      "Safe and effective laser hair removal for smooth, long-lasting results on any area.",
    shortDescription:
      "Laser hair removal for smooth, long-lasting results on any area.",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80",
    longDescription: [
      "Laser hair removal offers a convenient approach to managing unwanted hair. We assess your skin and hair type to recommend a safe, personalized plan.",
      "Your specialist will explain the number of sessions typically involved and aftercare. " + NOTE,
    ],
    benefits: [
      "Personalized session plan",
      "Support for smoother skin",
      "Comfort-focused care",
      "Aftercare guidance",
    ],
    process,
    idealFor: ["Unwanted facial hair", "Body hair management", "Busy lifestyles", "Long-term convenience"],
    duration: "15-45 min",
    faqs: [
      { question: "How many sessions will I need?", answer: "The number varies by area and individual. We advise after assessment." },
      { question: "Does it hurt?", answer: "Sensation varies. We use measures to keep you comfortable." },
      { question: "Can I do it year-round?", answer: "We advise on timing and sun exposure for the best experience." },
    ],
  },
  {
    id: "antiaging",
    slug: "anti-aging-treatment",
    title: "Anti-Aging Treatment",
    description:
      "Comprehensive solutions to diminish fine lines, wrinkles and restore youthful firmness.",
    shortDescription:
      "Comprehensive solutions to diminish fine lines, wrinkles and restore youthful firmness.",
    image:
      "https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=800&q=80",
    longDescription: [
      "Our anti-aging approach focuses on supporting your skin's natural appearance. We assess your concerns and recommend a plan tailored to your goals and preferences.",
      "We discuss realistic outcomes and maintenance. " + NOTE,
    ],
    benefits: [
      "Tailored rejuvenation plan",
      "Support for firmer-looking skin",
      "Fine-line and texture care",
      "Long-term skin guidance",
    ],
    process,
    idealFor: ["Fine lines", "Loss of firmness", "Texture changes", "Preventive care"],
    duration: "45-60 min",
    faqs: [
      { question: "When should I start?", answer: "There is no single age. We advise based on your skin and goals." },
      { question: "Are results immediate?", answer: "Some approaches take time. Your specialist sets expectations." },
      { question: "Is maintenance needed?", answer: "We recommend a maintenance plan tailored to you." },
    ],
  },
  {
    id: "hydrafacial",
    slug: "hydrafacial",
    title: "Hydrafacial",
    description:
      "Multi-step facial treatment that deeply cleanses, exfoliates and hydrates for instant glow.",
    shortDescription:
      "Multi-step facial that deeply cleanses, exfoliates and hydrates for a fresh glow.",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80",
    longDescription: [
      "Hydrafacial is a multi-step treatment designed to cleanse, exfoliate and hydrate. It is a popular choice for those seeking a refreshed, glowing appearance with minimal fuss.",
      "Your specialist tailors the steps to your skin. " + NOTE,
    ],
    benefits: [
      "Deep cleansing step",
      "Gentle exfoliation",
      "Hydration boost",
      "Fresh, glowing feel",
    ],
    process,
    idealFor: ["Dull skin", "Congestion", "Dryness", "Pre-event glow"],
    duration: "30-45 min",
    faqs: [
      { question: "Is there downtime?", answer: "Most people continue their day. We advise on aftercare." },
      { question: "How often can I do it?", answer: "Frequency varies. We suggest a plan during consultation." },
      { question: "Is it suitable for sensitive skin?", answer: "We adapt the steps to your comfort and skin." },
    ],
  },
];

export const getServiceBySlug = (slug: string) =>
  services.find((s) => s.slug === slug);

export { NOTE as RESULTS_NOTE };