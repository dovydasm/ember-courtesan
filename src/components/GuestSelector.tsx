import React, { useState } from 'react';
import { Guest } from '../data/types';
import { getGuestsBySlot, attributeLabels } from '../data/gameData';
import './GuestSelector.css';

// Import icons
import cleanIcon from '../assets/icons/inv_pet_broom.jpg';
import messyIcon from '../assets/icons/ability_creature_poison_06.jpg';
import dangerousIcon from '../assets/icons/achievement_legionpvptier3.jpg';
import safeIcon from '../assets/icons/ability_priest_angelicbulwark.jpg';
import decadentIcon from '../assets/icons/inv_misc_food_145_cake.jpg';
import humbleIcon from '../assets/icons/inv_crate_07.jpg';
import excitingIcon from '../assets/icons/inv_misc_missilelarge_purple.jpg';
import relaxingIcon from '../assets/icons/spell_nature_healingtouch.jpg';
import formalIcon from '../assets/icons/inv_shirt_white_01.jpg';
import casualIcon from '../assets/icons/inv_shirt_12.jpg';

const iconMap: Record<string, { positive: string; negative: string }> = {
  cleanliness: { positive: cleanIcon, negative: messyIcon },
  danger: { positive: dangerousIcon, negative: safeIcon },
  decadence: { positive: decadentIcon, negative: humbleIcon },
  excitement: { positive: excitingIcon, negative: relaxingIcon },
  formality: { positive: formalIcon, negative: casualIcon },
};

interface GuestSelectorProps {
  slot: 1 | 2 | 3 | 4;
  selectedGuest: Guest | null;
  onSelect: (guest: Guest | null) => void;
}

const getPreferenceBadges = (guest: Guest) => {
  const badges: { label: string; type: 'positive' | 'negative'; icon: string }[] = [];
  const attrs = ['cleanliness', 'danger', 'decadence', 'excitement', 'formality'] as const;

  for (const attr of attrs) {
    const pref = guest.preferences[attr];
    if (pref !== 0) {
      const labels = attributeLabels[attr];
      const icons = iconMap[attr];
      badges.push({
        label: pref > 0 ? labels.positive : labels.negative,
        type: pref > 0 ? 'positive' : 'negative',
        icon: pref > 0 ? icons.positive : icons.negative,
      });
    }
  }

  return badges;
};

export const GuestSelector: React.FC<GuestSelectorProps> = ({ slot, selectedGuest, onSelect }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const guests = getGuestsBySlot(slot);

  const handleSelect = (guest: Guest) => {
    onSelect(selectedGuest?.id === guest.id ? null : guest);
    setIsExpanded(false);
  };

  const selectedBadges = selectedGuest ? getPreferenceBadges(selectedGuest) : [];

  return (
    <div className={`guest-selector ${isExpanded ? 'expanded' : ''}`}>
      {/* Mobile: Selected guest header / expand trigger */}
      <div className="guest-selector-header" onClick={() => setIsExpanded(!isExpanded)}>
        {selectedGuest ? (
          <div className="guest-row">
            <span className="guest-name">{selectedGuest.name}</span>
            <div className="guest-badges">
              {selectedBadges.map((badge, i) => (
                <span key={i} className={`badge badge-${badge.type}`}>
                  <img src={badge.icon} alt="" className="badge-icon" />
                  {badge.label}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <span className="guest-placeholder">Select Guest {slot}</span>
        )}
        <span className="expand-arrow">{isExpanded ? '▲' : '▼'}</span>
      </div>

      {/* Desktop: Always visible / Mobile: Dropdown */}
      <div className="guest-options">
        {guests.map(guest => {
          const badges = getPreferenceBadges(guest);
          return (
            <button
              key={guest.id}
              className={`guest-button ${selectedGuest?.id === guest.id ? 'selected' : ''}`}
              onClick={() => handleSelect(guest)}
            >
              <div className="guest-row">
                <span className="guest-name">{guest.name}</span>
                <div className="guest-badges">
                  {badges.map((badge, i) => (
                    <span key={i} className={`badge badge-${badge.type}`}>
                      <img src={badge.icon} alt="" className="badge-icon" />
                      {badge.label}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
