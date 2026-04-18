export interface Game {
  id: string;
  title: string;
  tagline: string;
  releaseDate: string;
  platforms: string[];
  heroImage: string;
  thumbnail: string;
  description: string;
  features: {
    title: string;
    description: string;
    image: string;
  }[];
  trailerUrl: string;
  rating: string;
  color: string;
}

export const GAMES: Game[] = [
  {
    id: "gta-v",
    title: "Grand Theft Auto V",
    tagline: "Welcome to Los Santos",
    releaseDate: "Sept 17, 2013",
    platforms: ["PS5", "PS4", "Xbox Series X|S", "Xbox One", "PC"],
    heroImage: "https://picsum.photos/seed/gtavhero/1920/1080",
    thumbnail: "https://picsum.photos/seed/gtavthumb/600/800",
    description: "When a young street hustler, a retired bank robber and a terrifying psychopath find themselves entangled with some of the most frightening and deranged elements of the criminal underworld, the U.S. government and the entertainment industry, they must pull off a series of dangerous heists to survive in a ruthless city in which they can trust nobody, least of all each other.",
    features: [
      { title: "Los Santos & Blaine County", description: "The largest open world ever created in a Grand Theft Auto game.", image: "https://picsum.photos/seed/lsbc/800/600" },
      { title: "Three Protagonists", description: "Switch between Franklin, Michael and Trevor in an interconnected story.", image: "https://picsum.photos/seed/trioprotag/800/600" },
      { title: "GTA Online", description: "An ever-evolving online world with countless activities.", image: "https://picsum.photos/seed/gtaoonline/800/600" }
    ],
    trailerUrl: "https://www.youtube.com/embed/QkkoHAzjnUs",
    rating: "M",
    color: "#fcaf17"
  },
  {
    id: "rdr2",
    title: "Red Dead Redemption 2",
    tagline: "Outlaws for Life",
    releaseDate: "Oct 26, 2018",
    platforms: ["PS4", "Xbox One", "PC"],
    heroImage: "https://picsum.photos/seed/rdr2hero/1920/1080",
    thumbnail: "https://picsum.photos/seed/rdr2thumb/600/800",
    description: "America, 1899. The end of the wild west era has begun as lawmen hunt down the last remaining outlaw gangs. Those who will not surrender or succumb are killed.",
    features: [
      { title: "Arthur Morgan", description: "Follow the story of Arthur Morgan and the Van der Linde gang.", image: "https://picsum.photos/seed/arthur/800/600" },
      { title: "Extreme Realism", description: "A living, breathing world with unparalleled attention to detail.", image: "https://picsum.photos/seed/rdr2detail/800/600" },
      { title: "Red Dead Online", description: "Forge your own path in the wild frontiers of America.", image: "https://picsum.photos/seed/rdronline/800/600" }
    ],
    trailerUrl: "https://www.youtube.com/embed/eaW0tYpxn0k",
    rating: "M",
    color: "#f27d26"
  },
  {
    id: "gta-vi",
    title: "Grand Theft Auto VI",
    tagline: "Coming 2025",
    releaseDate: "2025",
    platforms: ["PS5", "Xbox Series X|S"],
    heroImage: "https://picsum.photos/seed/gtavihero/1920/1080",
    thumbnail: "https://picsum.photos/seed/gtavithumb/600/800",
    description: "Grand Theft Auto VI heads to the state of Leonida, home to the neon-soaked streets of Vice City and beyond in the biggest, most immersive evolution of the Grand Theft Auto series yet.",
    features: [
      { title: "Vice City", description: "Return to the neon-drenched streets of Vice City.", image: "https://picsum.photos/seed/vicecity/800/600" },
      { title: "Next-Gen Graphics", description: "Pushing the boundaries of what's possible on PS5 and Xbox Series X.", image: "https://picsum.photos/seed/gtavigfx/800/600" }
    ],
    trailerUrl: "https://www.youtube.com/embed/QdBZY2fkU-0",
    rating: "RP",
    color: "#ff00ff"
  }
];
