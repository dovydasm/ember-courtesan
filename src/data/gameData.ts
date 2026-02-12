import { Guest, Amenity } from './types';

// Guests organized by slot
// Preferences: 1 = likes, -1 = dislikes opposite, 0 = neutral
// cleanliness: 1 = Clean, -1 = Messy
// danger: 1 = Dangerous, -1 = Safe
// decadence: 1 = Decadent, -1 = Humble
// excitement: 1 = Exciting, -1 = Relaxing
// formality: 1 = Formal, -1 = Casual

export const guests: Guest[] = [
  // Slot 1 Guests
  {
    id: 'sika',
    name: 'Sika',
    slot: 1,
    preferences: { cleanliness: 1, danger: 0, decadence: 0, excitement: 0, formality: 0 },
    description: 'Prefers Clean atmosphere'
  },
  {
    id: 'marileth',
    name: 'Plague Deviser Marileth',
    slot: 1,
    preferences: { cleanliness: -1, danger: 0, decadence: 0, excitement: 0, formality: 0 },
    description: 'Prefers Messy atmosphere'
  },
  {
    id: 'choofa',
    name: 'Choofa',
    slot: 1,
    preferences: { cleanliness: 0, danger: 0, decadence: 0, excitement: 1, formality: 0 },
    description: 'Prefers Exciting atmosphere'
  },
  {
    id: 'kassir',
    name: 'Cryptkeeper Kassir',
    slot: 1,
    preferences: { cleanliness: 0, danger: 0, decadence: 0, excitement: 0, formality: 1 },
    description: 'Prefers Formal atmosphere'
  },

  // Slot 2 Guests
  {
    id: 'kleia-pelagos',
    name: 'Kleia & Pelagos',
    slot: 2,
    preferences: { cleanliness: 0, danger: 0, decadence: -1, excitement: 0, formality: 0 },
    description: 'Prefer Humble atmosphere'
  },
  {
    id: 'vole',
    name: 'Grandmaster Vole',
    slot: 2,
    preferences: { cleanliness: 0, danger: 1, decadence: 0, excitement: 0, formality: 0 },
    description: 'Prefers Dangerous atmosphere'
  },
  {
    id: 'aliothe',
    name: 'Droman Aliothe',
    slot: 2,
    preferences: { cleanliness: 0, danger: 0, decadence: 0, excitement: -1, formality: 0 },
    description: 'Prefers Relaxing atmosphere'
  },
  {
    id: 'stonehead',
    name: 'Stonehead',
    slot: 2,
    preferences: { cleanliness: 0, danger: 0, decadence: 0, excitement: 0, formality: -1 },
    description: 'Prefers Casual atmosphere'
  },

  // Slot 3 Guests
  {
    id: 'adrestes',
    name: 'Polemarch Adrestes',
    slot: 3,
    preferences: { cleanliness: 1, danger: 0, decadence: 0, excitement: 0, formality: 1 },
    description: 'Prefers Clean and Formal atmosphere'
  },
  {
    id: 'mograine',
    name: 'Alexandros Mograine',
    slot: 3,
    preferences: { cleanliness: 0, danger: -1, decadence: -1, excitement: 0, formality: 0 },
    description: 'Prefers Safe and Humble atmosphere'
  },
  {
    id: 'korayn',
    name: 'Hunt-Captain Korayn',
    slot: 3,
    preferences: { cleanliness: 0, danger: 1, decadence: 0, excitement: 0, formality: -1 },
    description: 'Prefers Dangerous and Casual atmosphere'
  },
  {
    id: 'rendle',
    name: 'Rendle & Cudgelface',
    slot: 3,
    preferences: { cleanliness: -1, danger: 0, decadence: 0, excitement: -1, formality: 0 },
    description: 'Prefer Messy and Relaxing atmosphere'
  },

  // Slot 4 Guests
  {
    id: 'mikanikos',
    name: 'Mikanikos',
    slot: 4,
    preferences: { cleanliness: 1, danger: -1, decadence: -1, excitement: 0, formality: 0 },
    description: 'Prefers Clean, Safe, and Humble atmosphere'
  },
  {
    id: 'vashj',
    name: 'Baroness Vashj',
    slot: 4,
    preferences: { cleanliness: 0, danger: 1, decadence: 1, excitement: 1, formality: 0 },
    description: 'Prefers Dangerous, Decadent, and Exciting atmosphere'
  },
  {
    id: 'moonberry',
    name: 'Lady Moonberry',
    slot: 4,
    preferences: { cleanliness: -1, danger: 0, decadence: 0, excitement: 1, formality: -1 },
    description: 'Prefers Messy, Exciting, and Casual atmosphere'
  },
  {
    id: 'countess',
    name: 'The Countess',
    slot: 4,
    preferences: { cleanliness: 0, danger: 0, decadence: 1, excitement: -1, formality: 1 },
    description: 'Prefers Decadent, Relaxing, and Formal atmosphere'
  },
];

export const amenities: Amenity[] = [
  // Refreshments
  {
    id: 'tea-party',
    name: "Tubbin's Tea Party",
    category: 'refreshments',
    effects: { cleanliness: 0, danger: 0, decadence: 0, excitement: -1, formality: 1 },
    description: '+Relaxing, +Formal'
  },
  {
    id: 'divine-desserts',
    name: 'Divine Desserts',
    category: 'refreshments',
    effects: { cleanliness: -1, danger: 0, decadence: 1, excitement: 0, formality: 0 },
    description: '+Messy, +Decadent'
  },
  {
    id: 'mushroom-surprise',
    name: 'Mushroom Surprise',
    category: 'refreshments',
    effects: { cleanliness: 0, danger: 1, decadence: -1, excitement: 0, formality: 0 },
    description: '+Dangerous, +Humble'
  },

  // Entertainment
  {
    id: 'atoning-rituals',
    name: 'Atoning Rituals',
    category: 'entertainment',
    effects: { cleanliness: 0, danger: 0, decadence: -1, excitement: 0, formality: 1 },
    description: '+Humble, +Formal'
  },
  {
    id: 'glimpse-wilds',
    name: 'Glimpse of the Wilds',
    category: 'entertainment',
    effects: { cleanliness: 1, danger: -1, decadence: 0, excitement: 0, formality: 0 },
    description: '+Clean, +Safe'
  },
  {
    id: 'lost-chalice',
    name: 'Lost Chalice Band',
    category: 'entertainment',
    effects: { cleanliness: 0, danger: 0, decadence: 1, excitement: 1, formality: 0 },
    description: '+Decadent, +Exciting'
  },

  // Decorations
  {
    id: 'traditional',
    name: 'Traditional',
    category: 'decorations',
    effects: { cleanliness: 1, danger: 1, decadence: 0, excitement: 0, formality: 0 },
    description: '+Clean, +Dangerous'
  },
  {
    id: 'mortal-reminders',
    name: 'Mortal Reminders',
    category: 'decorations',
    effects: { cleanliness: 0, danger: 0, decadence: 0, excitement: -1, formality: -1 },
    description: '+Relaxing, +Casual'
  },
  {
    id: 'mystery-mirrors',
    name: 'Mystery Mirrors',
    category: 'decorations',
    effects: { cleanliness: 0, danger: -1, decadence: 0, excitement: 1, formality: 0 },
    description: '+Safe, +Exciting'
  },

  // Security
  {
    id: 'venthyr-volunteers',
    name: 'Venthyr Volunteers',
    category: 'security',
    effects: { cleanliness: 0, danger: 1, decadence: 0, excitement: 1, formality: 0 },
    description: '+Dangerous, +Exciting'
  },
  {
    id: 'stoneborn-reserves',
    name: 'Stoneborn Reserves',
    category: 'security',
    effects: { cleanliness: 0, danger: -1, decadence: 1, excitement: 0, formality: 0 },
    description: '+Safe, +Decadent'
  },
  {
    id: 'maldraxxian-army',
    name: 'Maldraxxian Army',
    category: 'security',
    effects: { cleanliness: -1, danger: 0, decadence: 0, excitement: 0, formality: -1 },
    description: '+Messy, +Casual'
  },
];

export const getGuestsBySlot = (slot: 1 | 2 | 3 | 4): Guest[] => {
  return guests.filter(g => g.slot === slot);
};

export const getAmenitiesByCategory = (category: Amenity['category']): Amenity[] => {
  return amenities.filter(a => a.category === category);
};

export const attributeLabels = {
  cleanliness: { negative: 'Messy', positive: 'Clean' },
  danger: { negative: 'Safe', positive: 'Dangerous' },
  decadence: { negative: 'Humble', positive: 'Decadent' },
  excitement: { negative: 'Relaxing', positive: 'Exciting' },
  formality: { negative: 'Casual', positive: 'Formal' },
};
