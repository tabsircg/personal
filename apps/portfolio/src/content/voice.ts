export type Testimonial = {
  name: string;
  years: string;
  duration: number;
  aspectRatio: number;
  src?: string;
  lines: Array<{ at: number; text: string }>;
};

export const testimonials: Testimonial[] = [
  {
    name: "Eric Bihr",
    years: "2025-2026",
    duration: 73.5,
    aspectRatio: 1.777,
    src: "https://media.tabsircg.com/portfolio/testimonials/client-testimonial-ERIC-Postchart.mov",
    lines: [
      { at: 0, text: "If you have a chance to work with him," },
      { at: 4.4, text: "I would absolutely pick him over anybody else." },
    ],
  },
];
