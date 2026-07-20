export type CoastyCharacter = {
  id: string;
  name: string;
  role: string;
  image: string;
};

export const coastyCharacters: CoastyCharacter[] = [
  { id: "astro", name: "Astro", role: "Space Explorer", image: "/coasty/characters/Astro.png" },
  { id: "circuit", name: "Circuit", role: "Tech Genius", image: "/coasty/characters/Circuit.png" },
  { id: "scout", name: "Scout", role: "Adventure Seeker", image: "/coasty/characters/Scout.png" },
  { id: "solana", name: "Solana", role: "Solar Sage", image: "/coasty/characters/Solana.png" },
  { id: "zabble", name: "Dr. Zabble", role: "Mad Scientist", image: "/coasty/characters/dr.zabble.png" },
  { id: "frostbyte", name: "Frostbyte", role: "Ice Warrior", image: "/coasty/characters/frostbyte.png" },
  { id: "orbit", name: "Orbit", role: "Cosmic Traveler", image: "/coasty/characters/orbit.png" },
  { id: "rune", name: "Rune", role: "Mystic Wanderer", image: "/coasty/characters/rune.png" },
  { id: "vex", name: "Vex", role: "Cunning Trickster", image: "/coasty/characters/Fox.png" },
];

export type TriviaQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
};

export const trivia: TriviaQuestion[] = [
  {
    question: "What's the world's best-selling beer style?",
    options: ["Stout", "Pale Lager", "IPA", "Porter"],
    correctIndex: 1,
  },
  {
    question: "Which city is known as the birthplace of the cocktail?",
    options: ["New Orleans", "London", "Havana", "New York"],
    correctIndex: 0,
  },
  {
    question: "What does 'IPA' stand for?",
    options: [
      "Iced Pale Ale",
      "India Pale Ale",
      "International Pale Ale",
      "Imperial Pale Ale",
    ],
    correctIndex: 1,
  },
];
