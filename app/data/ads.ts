import type { Ad } from "../types/ad";

export const ads: Ad[] = [
  {
    id: "1",
    title: "Shopping for Saturday ",
    area: "Downtown",
    description:
      "I'm looking for someone to do some grocery shopping for me on Saturday morning.",
    category: "shopping",
  },
  {
    id: "2",
    title: "Dog walking",
    area: "Uptown",
    description:
      "I have free afternoons this week and would be happy to take your dog for an hour-long walk.",
    category: "pets",
  },
  {
    id: "3",
    title: "Help assembling a wardrobe",
    area: "Suburbs",
    description: "I need an extra pair of hands to assemble an IKEA wardrobe",
    category: "other",
  },
  {
    id: "4",
    title: "Pick up a prescription",
    area: "Old Town",
    description:
      "I can't leave the house this week and need someone to pick up a prescription from the pharmacy around the corner.",
    category: "shopping",
  },
  {
    id: "5",
    title: "Cat sitting over the weekend",
    area: "Riverside",
    description:
      "I'm away from Friday to Sunday and need someone to feed my cat and clean the litter box once a day.",
    category: "pets",
  },
];
