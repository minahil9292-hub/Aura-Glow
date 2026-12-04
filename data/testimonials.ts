export interface Testimonial {
  id: string;
  name: string;
  text: string;
  image: string;
}

export const testimonials: Testimonial[] = [
  { id: "1", name: "Emily Johnson", text: "The team at Aura Glow transformed my confidence. After years of struggling with acne, I finally have clear, healthy skin. The personalized treatment plan made all the difference.", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80" },
  { id: "2", name: "Michael Chen", text: "I was hesitant about laser treatments, but the team explained everything thoroughly and the results exceeded my expectations. My pigmentation has significantly improved.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80" },
  { id: "3", name: "Sarah Williams", text: "The Hydrafacial here is incredible! My skin has never looked better. The clinic is beautiful and the staff is so professional and caring. Highly recommend!", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80" },
  { id: "4", name: "Amanda Roberts", text: "From the consultation to the follow-up, every step was handled with care and expertise. The anti-aging treatment has taken years off my skin. Worth every penny!", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80" },
];
