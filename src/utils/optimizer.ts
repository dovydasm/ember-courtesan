import { Guest, Amenity, SelectedGuests, SelectedAmenities, CourtAtmosphere, GuestCompatibility } from '../data/types';
import { guests, getAmenitiesByCategory, attributeLabels } from '../data/gameData';

// Calculate the combined preferences of selected guests
export function calculateCombinedPreferences(selectedGuests: SelectedGuests): CourtAtmosphere {
  const guestList = [selectedGuests.slot1, selectedGuests.slot2, selectedGuests.slot3, selectedGuests.slot4]
    .filter((g): g is Guest => g !== null);

  const combined: CourtAtmosphere = {
    cleanliness: 0,
    danger: 0,
    decadence: 0,
    excitement: 0,
    formality: 0,
  };

  for (const guest of guestList) {
    combined.cleanliness += guest.preferences.cleanliness;
    combined.danger += guest.preferences.danger;
    combined.decadence += guest.preferences.decadence;
    combined.excitement += guest.preferences.excitement;
    combined.formality += guest.preferences.formality;
  }

  return combined;
}

// Calculate atmosphere from selected amenities
export function calculateAtmosphere(selectedAmenities: SelectedAmenities): CourtAtmosphere {
  const amenityList = [
    selectedAmenities.refreshments,
    selectedAmenities.entertainment,
    selectedAmenities.decorations,
    selectedAmenities.security,
  ].filter((a): a is Amenity => a !== null);

  const atmosphere: CourtAtmosphere = {
    cleanliness: 0,
    danger: 0,
    decadence: 0,
    excitement: 0,
    formality: 0,
  };

  for (const amenity of amenityList) {
    atmosphere.cleanliness += amenity.effects.cleanliness;
    atmosphere.danger += amenity.effects.danger;
    atmosphere.decadence += amenity.effects.decadence;
    atmosphere.excitement += amenity.effects.excitement;
    atmosphere.formality += amenity.effects.formality;
  }

  return atmosphere;
}

// Calculate happiness score for a guest given an atmosphere
export function calculateGuestHappiness(guest: Guest, atmosphere: CourtAtmosphere): number {
  let score = 0;
  const attrs = ['cleanliness', 'danger', 'decadence', 'excitement', 'formality'] as const;

  for (const attr of attrs) {
    const pref = guest.preferences[attr];
    const atm = atmosphere[attr];

    if (pref !== 0) {
      // Guest cares about this attribute
      if (Math.sign(atm) === pref) {
        // Atmosphere matches preference
        score += Math.abs(atm);
      } else if (Math.sign(atm) === -pref && atm !== 0) {
        // Atmosphere is opposite of preference
        score -= Math.abs(atm);
      }
    }
  }

  return score;
}

// Calculate total happiness for all selected guests
export function calculateTotalHappiness(selectedGuests: SelectedGuests, atmosphere: CourtAtmosphere): number {
  const guestList = [selectedGuests.slot1, selectedGuests.slot2, selectedGuests.slot3, selectedGuests.slot4]
    .filter((g): g is Guest => g !== null);

  return guestList.reduce((total, guest) => total + calculateGuestHappiness(guest, atmosphere), 0);
}

// Find optimal amenities for selected guests
export function findOptimalAmenities(selectedGuests: SelectedGuests): {
  amenities: SelectedAmenities;
  atmosphere: CourtAtmosphere;
  totalHappiness: number;
  guestScores: { guest: Guest; score: number }[];
} {
  const refreshments = getAmenitiesByCategory('refreshments');
  const entertainment = getAmenitiesByCategory('entertainment');
  const decorations = getAmenitiesByCategory('decorations');
  const security = getAmenitiesByCategory('security');

  let bestCombination: SelectedAmenities = {
    refreshments: null,
    entertainment: null,
    decorations: null,
    security: null,
  };
  let bestScore = -Infinity;
  let bestAtmosphere: CourtAtmosphere = { cleanliness: 0, danger: 0, decadence: 0, excitement: 0, formality: 0 };

  // Try all combinations of amenities
  for (const r of refreshments) {
    for (const e of entertainment) {
      for (const d of decorations) {
        for (const s of security) {
          const combo: SelectedAmenities = {
            refreshments: r,
            entertainment: e,
            decorations: d,
            security: s,
          };

          const atmosphere = calculateAtmosphere(combo);
          const score = calculateTotalHappiness(selectedGuests, atmosphere);

          if (score > bestScore) {
            bestScore = score;
            bestCombination = combo;
            bestAtmosphere = atmosphere;
          }
        }
      }
    }
  }

  // Calculate individual guest scores
  const guestList = [selectedGuests.slot1, selectedGuests.slot2, selectedGuests.slot3, selectedGuests.slot4]
    .filter((g): g is Guest => g !== null);

  const guestScores = guestList.map(guest => ({
    guest,
    score: calculateGuestHappiness(guest, bestAtmosphere),
  }));

  return {
    amenities: bestCombination,
    atmosphere: bestAtmosphere,
    totalHappiness: bestScore,
    guestScores,
  };
}

// Find conflicts between guests
export function findGuestConflicts(guestA: Guest, guestB: Guest): string[] {
  const conflicts: string[] = [];
  const attrs = ['cleanliness', 'danger', 'decadence', 'excitement', 'formality'] as const;

  for (const attr of attrs) {
    const prefA = guestA.preferences[attr];
    const prefB = guestB.preferences[attr];

    if (prefA !== 0 && prefB !== 0 && prefA !== prefB) {
      const labels = attributeLabels[attr];
      const labelA = prefA > 0 ? labels.positive : labels.negative;
      const labelB = prefB > 0 ? labels.positive : labels.negative;
      conflicts.push(`${guestA.name} wants ${labelA}, ${guestB.name} wants ${labelB}`);
    }
  }

  return conflicts;
}

// Find synergies between guests
export function findGuestSynergies(guestA: Guest, guestB: Guest): string[] {
  const synergies: string[] = [];
  const attrs = ['cleanliness', 'danger', 'decadence', 'excitement', 'formality'] as const;

  for (const attr of attrs) {
    const prefA = guestA.preferences[attr];
    const prefB = guestB.preferences[attr];

    if (prefA !== 0 && prefB !== 0 && prefA === prefB) {
      const labels = attributeLabels[attr];
      const label = prefA > 0 ? labels.positive : labels.negative;
      synergies.push(`Both prefer ${label}`);
    }
  }

  return synergies;
}

// Calculate compatibility score between all selected guests
export function analyzeGuestCompatibility(selectedGuests: SelectedGuests): {
  totalConflicts: string[];
  totalSynergies: string[];
  compatibilityScore: number;
} {
  const guestList = [selectedGuests.slot1, selectedGuests.slot2, selectedGuests.slot3, selectedGuests.slot4]
    .filter((g): g is Guest => g !== null);

  const allConflicts: string[] = [];
  const allSynergies: string[] = [];
  let compatibilityScore = 0;

  for (let i = 0; i < guestList.length; i++) {
    for (let j = i + 1; j < guestList.length; j++) {
      const conflicts = findGuestConflicts(guestList[i], guestList[j]);
      const synergies = findGuestSynergies(guestList[i], guestList[j]);

      allConflicts.push(...conflicts);
      allSynergies.push(...synergies);

      compatibilityScore += synergies.length - conflicts.length;
    }
  }

  return {
    totalConflicts: allConflicts,
    totalSynergies: allSynergies,
    compatibilityScore,
  };
}

// Find the best guest combinations
export function findOptimalGuestCombos(topN: number = 10): GuestCompatibility[] {
  const slot1Guests = guests.filter(g => g.slot === 1);
  const slot2Guests = guests.filter(g => g.slot === 2);
  const slot3Guests = guests.filter(g => g.slot === 3);
  const slot4Guests = guests.filter(g => g.slot === 4);

  const allCombos: GuestCompatibility[] = [];

  for (const g1 of slot1Guests) {
    for (const g2 of slot2Guests) {
      for (const g3 of slot3Guests) {
        for (const g4 of slot4Guests) {
          const guestGroup = [g1, g2, g3, g4];
          const allConflicts: string[] = [];
          const allSynergies: string[] = [];

          for (let i = 0; i < guestGroup.length; i++) {
            for (let j = i + 1; j < guestGroup.length; j++) {
              allConflicts.push(...findGuestConflicts(guestGroup[i], guestGroup[j]));
              allSynergies.push(...findGuestSynergies(guestGroup[i], guestGroup[j]));
            }
          }

          // Also consider how well amenities can satisfy them
          const selectedGuests: SelectedGuests = {
            slot1: g1,
            slot2: g2,
            slot3: g3,
            slot4: g4,
          };
          const optimal = findOptimalAmenities(selectedGuests);

          // Score = synergies - conflicts + optimal happiness
          const score = allSynergies.length * 2 - allConflicts.length * 2 + optimal.totalHappiness;

          allCombos.push({
            guests: guestGroup,
            score,
            conflicts: allConflicts,
            synergies: allSynergies,
          });
        }
      }
    }
  }

  // Sort by score descending and return top N
  allCombos.sort((a, b) => b.score - a.score);
  return allCombos.slice(0, topN);
}
