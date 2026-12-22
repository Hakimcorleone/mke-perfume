// Journal: short, useful guides that answer what perfume buyers search for.

export type Guide = {
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  date: string;
  minutes: number;
  intro: string;
  sections: { h: string; p: string[]; list?: string[] }[];
  cta: { text: string; href: string };
};

export const GUIDES: Guide[] = [
  {
    slug: "edp-edt-extrait-difference",
    title: "EDP, EDT or Extrait: what is the difference?",
    description: "A simple guide to Eau de Toilette, Eau de Parfum and Extrait de Parfum: how strong each one is, how long it lasts, and which to choose.",
    image: "/img/stem.jpg",
    imageAlt: "A single flower stem in soft light",
    date: "2026-12-22",
    minutes: 3,
    intro: "The name on the bottle tells you how much perfume oil is inside. More oil usually means a stronger scent that lasts longer on the skin.",
    sections: [
      { h: "Eau de Toilette (EDT)", p: ["The lightest of the three. Fresh and easy, good for hot days and the office. Spray again in the afternoon if you want."] },
      { h: "Eau de Parfum (EDP)", p: ["The most popular choice. Stronger than EDT and lasts through a working day on most people."] },
      { h: "Extrait de Parfum", p: ["The richest. A little goes a long way. Best for evenings, weddings and special days."] },
      { h: "Which one for you?", p: ["A quick guide:"], list: ["Daily wear in Malaysian heat: EDT or a fresh EDP.", "One scent for work and dinner: EDP.", "Special occasions: Extrait."] },
    ],
    cta: { text: "Shop the collection", href: "/shop/" },
  },
  {
    slug: "how-to-make-perfume-last-longer",
    title: "How to make your perfume last longer",
    description: "Simple ways to make perfume last longer in hot and humid weather: where to spray, when to spray, and how to store your bottle.",
    image: "/img/notes.jpg",
    imageAlt: "Soft pink peony petals",
    date: "2026-12-22",
    minutes: 3,
    intro: "Heat and humidity make perfume fade faster. A few small habits help it stay with you for longer.",
    sections: [
      { h: "Spray on moisturised skin", p: ["Perfume holds better on skin that is not dry. Apply an unscented lotion first."] },
      { h: "Pick the right spots", p: ["Spray where the skin is warm:"], list: ["Inner wrists", "Behind the ears", "Base of the neck", "Inside the elbows"] },
      { h: "Do not rub", p: ["Rubbing your wrists together breaks the top notes faster. Let it dry on its own."] },
      { h: "Store it well", p: ["Keep the bottle in its box, away from sunlight and the bathroom. Heat and light change the scent over time."] },
    ],
    cta: { text: "Find your scent", href: "/shop/" },
  },
  {
    slug: "how-to-choose-a-perfume-gift",
    title: "How to choose a perfume as a gift",
    description: "Not sure what they like? How to choose a perfume gift by personality, occasion and season, and why a discovery set is the safest choice.",
    image: "/img/story.jpg",
    imageAlt: "A rose in a clear glass",
    date: "2026-12-22",
    minutes: 4,
    intro: "Perfume is personal, so a gift can feel risky. These simple steps make it easier.",
    sections: [
      { h: "Think about their style", p: ["Match the scent family to the person:"], list: ["Simple and neat: Fresh or Musky.", "Romantic: Floral.", "Warm and calm: Woody.", "Bold, loves dressing up: Amber."] },
      { h: "Think about when they will wear it", p: ["For work, choose something soft. For weddings and raya, a richer Eau de Parfum or Extrait works well."] },
      { h: "Still not sure?", p: ["Give the Discovery Set. They try all eight scents at home and choose the one they love."] },
      { h: "For weddings and companies", p: ["For door gifts and corporate gifts, send us the quantity and date. We suggest sizes, packaging and a card."] },
    ],
    cta: { text: "Gift enquiry", href: "/gifting/#enquiry" },
  },
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
