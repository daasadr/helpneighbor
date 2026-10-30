export const AD_CATEGORIES = [
  "shopping",
  "pets",
  "garden",
  "repairs",
  "babysitting",
  "other",
] as const;

export type AdCategory = (typeof AD_CATEGORIES)[number];

export type Ad = {
  id: string;
  title: string;
  area: string;
  description: string;
  category: AdCategory;
};
