export type AttributeValue = -1 | 0 | 1; // -1 = dislikes, 0 = neutral, 1 = likes

export interface AttributePreferences {
  cleanliness: AttributeValue; // -1 = Messy, 1 = Clean
  danger: AttributeValue;      // -1 = Safe, 1 = Dangerous
  decadence: AttributeValue;   // -1 = Humble, 1 = Decadent
  excitement: AttributeValue;  // -1 = Relaxing, 1 = Exciting
  formality: AttributeValue;   // -1 = Casual, 1 = Formal
}

export interface Guest {
  id: string;
  name: string;
  slot: 1 | 2 | 3 | 4;
  preferences: AttributePreferences;
  description: string;
}

export interface AmenityEffect {
  cleanliness: number;
  danger: number;
  decadence: number;
  excitement: number;
  formality: number;
}

export interface Amenity {
  id: string;
  name: string;
  category: 'refreshments' | 'entertainment' | 'decorations' | 'security';
  effects: AmenityEffect;
  description: string;
}

export interface CourtAtmosphere {
  cleanliness: number;
  danger: number;
  decadence: number;
  excitement: number;
  formality: number;
}

export interface SelectedGuests {
  slot1: Guest | null;
  slot2: Guest | null;
  slot3: Guest | null;
  slot4: Guest | null;
}

export interface SelectedAmenities {
  refreshments: Amenity | null;
  entertainment: Amenity | null;
  decorations: Amenity | null;
  security: Amenity | null;
}

export interface GuestCompatibility {
  guests: Guest[];
  score: number;
  conflicts: string[];
  synergies: string[];
}
