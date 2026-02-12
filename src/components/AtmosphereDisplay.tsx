import React from 'react';
import { CourtAtmosphere } from '../data/types';
import { attributeLabels } from '../data/gameData';
import './AtmosphereDisplay.css';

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

interface AtmosphereDisplayProps {
  atmosphere: CourtAtmosphere;
  title?: string;
}

export const AtmosphereDisplay: React.FC<AtmosphereDisplayProps> = ({ atmosphere, title = 'Court Atmosphere' }) => {
  const attrs = ['cleanliness', 'danger', 'decadence', 'excitement', 'formality'] as const;

  return (
    <div className="atmosphere-display">
      <h3>{title}</h3>
      <div className="atmosphere-bars">
        {attrs.map(attr => {
          const value = atmosphere[attr];
          const labels = attributeLabels[attr];
          const icons = iconMap[attr];
          const percentage = Math.min(Math.abs(value) * 33.33, 100);
          const isPositive = value > 0;
          const isNegative = value < 0;

          return (
            <div key={attr} className="atmosphere-row">
              <div className="atmosphere-icons">
                <img
                  src={icons.negative}
                  alt={labels.negative}
                  className={`attr-icon ${isNegative ? 'active' : ''}`}
                  title={labels.negative}
                />
              </div>
              <div className="atmosphere-bar-container">
                <div className="atmosphere-label left">{labels.negative}</div>
                <div className="atmosphere-bar">
                  <div className="bar-center" />
                  {isNegative && (
                    <div
                      className="bar-fill negative"
                      style={{ width: `${percentage}%` }}
                    />
                  )}
                  {isPositive && (
                    <div
                      className="bar-fill positive"
                      style={{ width: `${percentage}%`, left: '50%' }}
                    />
                  )}
                </div>
                <div className="atmosphere-label right">{labels.positive}</div>
              </div>
              <div className="atmosphere-icons">
                <img
                  src={icons.positive}
                  alt={labels.positive}
                  className={`attr-icon ${isPositive ? 'active' : ''}`}
                  title={labels.positive}
                />
              </div>
              <div className="atmosphere-value">
                {value > 0 ? '+' : ''}{value}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
