export interface Character {
  id: number;
  name: string;
  actor: string;
  role: "protagonist" | "antagonist" | "supporting";
  status: "alive" | "deceased" | "unknown";
  affiliation: "FBI" | "The Following" | "Neutral" | "Other";
  seasons: number[];
  description: string;
  abilities: string[];
  episodeCount: number;
  firstAppearance: string;
  lastAppearance: string;
  imageColor: string;
  killCount?: number;
  quote?: string;
}

export const characters: Character[] = [
  {
    id: 1,
    name: "Ryan Hardy",
    actor: "Kevin Bacon",
    role: "protagonist",
    status: "alive",
    affiliation: "FBI",
    seasons: [1, 2, 3],
    description: "Former FBI agent with a drinking problem who originally caught Joe Carroll. Brought back to help recapture him when he escapes.",
    abilities: ["Criminal profiling", "Combat expertise", "Interrogation", "Tactical planning"],
    episodeCount: 45,
    firstAppearance: "S01E01 - Pilot",
    lastAppearance: "S03E15 - Forgive",
    imageColor: "#1a3a5c",
    killCount: 38,
    quote: "I wrote a book about a killer. Turns out the killer read it."
  },
  {
    id: 2,
    name: "Joe Carroll",
    actor: "James Purefoy",
    role: "antagonist",
    status: "deceased",
    affiliation: "The Following",
    seasons: [1, 2, 3],
    description: "Charismatic English literature professor turned serial killer obsessed with Edgar Allan Poe. Leader of a cult of devoted followers.",
    abilities: ["Manipulation", "Charisma", "Literary knowledge", "Strategic planning", "Combat"],
    episodeCount: 42,
    firstAppearance: "S01E01 - Pilot",
    lastAppearance: "S03E15 - Forgive",
    imageColor: "#5c1a1a",
    killCount: 89,
    quote: "Every good story needs a villain. I've simply chosen to live mine."
  },
  {
    id: 3,
    name: "Claire Matthews",
    actor: "Natalie Zea",
    role: "supporting",
    status: "alive",
    affiliation: "Neutral",
    seasons: [1, 2],
    description: "Joe Carroll's ex-wife and mother of his son Joey. Becomes deeply entangled in the conflict between Joe and Ryan Hardy.",
    abilities: ["Resourcefulness", "Survival instinct", "Emotional intelligence"],
    episodeCount: 22,
    firstAppearance: "S01E01 - Pilot",
    lastAppearance: "S02E15 - Forgive",
    imageColor: "#2a4a3a",
    quote: "I survived. That has to mean something."
  },
  {
    id: 4,
    name: "Emma Hill",
    actor: "Valorie Curry",
    role: "antagonist",
    status: "deceased",
    affiliation: "The Following",
    seasons: [1, 2, 3],
    description: "One of Joe Carroll's most devoted and dangerous followers. Helped orchestrate his escape and various attacks.",
    abilities: ["Deception", "Combat", "Manipulation", "Infiltration"],
    episodeCount: 38,
    firstAppearance: "S01E01 - Pilot",
    lastAppearance: "S03E10 - Evermore",
    imageColor: "#4a2a4a",
    killCount: 23,
    quote: "Everything I do, I do for Joe."
  },
  {
    id: 5,
    name: "Mike Weston",
    actor: "Shawn Ashmore",
    role: "protagonist",
    status: "alive",
    affiliation: "FBI",
    seasons: [1, 2, 3],
    description: "Young and eager FBI agent who becomes Ryan Hardy's partner and close ally throughout the investigation.",
    abilities: ["Investigation", "Combat", "Technology", "Loyalty"],
    episodeCount: 40,
    firstAppearance: "S01E02 - Chapter Two",
    lastAppearance: "S03E15 - Forgive",
    imageColor: "#1a3a4a",
    killCount: 12,
    quote: "I'm not Hardy. But I'm learning."
  },
  {
    id: 6,
    name: "Debra Parker",
    actor: "Annie Parisse",
    role: "protagonist",
    status: "deceased",
    affiliation: "FBI",
    seasons: [1, 2],
    description: "FBI agent and expert on cults who leads the task force investigating Joe Carroll's following.",
    abilities: ["Cult psychology", "Leadership", "Investigation", "Profiling"],
    episodeCount: 23,
    firstAppearance: "S01E01 - Pilot",
    lastAppearance: "S02E03 - Trust Me",
    imageColor: "#3a2a1a",
    quote: "Cults don't just happen. Someone builds them with purpose."
  },
  {
    id: 7,
    name: "Jacob Wells",
    actor: "Nico Tortorella",
    role: "antagonist",
    status: "deceased",
    affiliation: "The Following",
    seasons: [1, 2],
    description: "A member of Joe's cult who struggled with his own capacity for violence while maintaining a deep loyalty to his leader.",
    abilities: ["Deception", "Infiltration", "Emotional manipulation"],
    episodeCount: 21,
    firstAppearance: "S01E01 - Pilot",
    lastAppearance: "S02E09 - Unmasked",
    imageColor: "#2a3a2a",
    killCount: 7,
    quote: "I never wanted to be a killer. But here we are."
  },
  {
    id: 8,
    name: "Mark Gray",
    actor: "Sam Underwood",
    role: "antagonist",
    status: "deceased",
    affiliation: "The Following",
    seasons: [2, 3],
    description: "One of twin brothers who become major threats in later seasons. Deeply disturbed and obsessed with revenge.",
    abilities: ["Unpredictability", "Violence", "Tracking", "Disguise"],
    episodeCount: 24,
    firstAppearance: "S02E01 - Resurrection",
    lastAppearance: "S03E14 - Dead or Alive",
    imageColor: "#3a1a2a",
    killCount: 15,
    quote: "Grief is just love with nowhere to go."
  },
  {
    id: 9,
    name: "Luke Gray",
    actor: "Sam Underwood",
    role: "antagonist",
    status: "deceased",
    affiliation: "The Following",
    seasons: [2],
    description: "Mark's twin brother, equally dangerous and unhinged. Together they form a terrifying duo with a shared obsession.",
    abilities: ["Violence", "Manipulation", "Twin coordination"],
    episodeCount: 14,
    firstAppearance: "S02E01 - Resurrection",
    lastAppearance: "S02E15 - Forgive",
    imageColor: "#2a1a3a",
    killCount: 19
  },
  {
    id: 10,
    name: "Lily Gray",
    actor: "Connie Nielsen",
    role: "antagonist",
    status: "deceased",
    affiliation: "The Following",
    seasons: [2],
    description: "A wealthy and sophisticated woman who leads her own cult and becomes a major antagonist in Season 2.",
    abilities: ["Wealth", "Manipulation", "Leadership", "Strategic planning"],
    episodeCount: 11,
    firstAppearance: "S02E01 - Resurrection",
    lastAppearance: "S02E11 - Freedom",
    imageColor: "#4a3a1a",
    killCount: 8,
    quote: "Power is simply the ability to bend others to your will."
  },
  {
    id: 11,
    name: "Max Hardy",
    actor: "Jessica Stroup",
    role: "protagonist",
    status: "alive",
    affiliation: "FBI",
    seasons: [2, 3],
    description: "Ryan Hardy's niece and a NYPD detective who becomes involved in helping him track down killers.",
    abilities: ["Investigation", "Combat", "Resourcefulness", "Loyalty"],
    episodeCount: 29,
    firstAppearance: "S02E01 - Resurrection",
    lastAppearance: "S03E15 - Forgive",
    imageColor: "#1a4a3a",
    quote: "Family means you don't walk away."
  },
  {
    id: 12,
    name: "Theo Noble",
    actor: "Michael Ealy",
    role: "antagonist",
    status: "deceased",
    affiliation: "Other",
    seasons: [3],
    description: "A mysterious and highly skilled serial killer who becomes the primary antagonist in Season 3.",
    abilities: ["Hacking", "Identity theft", "Tactical expertise", "Psychological manipulation"],
    episodeCount: 15,
    firstAppearance: "S03E01 - New Blood",
    lastAppearance: "S03E14 - Dead or Alive",
    imageColor: "#1a2a4a",
    killCount: 31,
    quote: "I've been hiding my whole life. You'll never find me."
  }
];
