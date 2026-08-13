export interface BuilderCardData {
  id?: string;
  name: string;
  photo: string; // Base64 data URL or image path
  role: string;
  eventDate?: string; // YYYY-MM-DD or formatted string
  cardId?: string; // e.g. HHGOA2026
  photoZoom?: number; // 1.0 to 3.0
  photoOffsetX?: number; // -150 to 150
  photoOffsetY?: number; // -150 to 150
  photoRotate?: number; // 0, 90, 180, 270
}

export type PresetRole =
  | "Full Stack Developer"
  | "AI/ML Developer"
  | "Frontend Developer"
  | "Backend Developer"
  | "Software Engineer"
  | "Web3 / Smart Contract Dev"
  | "UI/UX Designer"
  | "Problem Solver"
  | "Product Builder";
