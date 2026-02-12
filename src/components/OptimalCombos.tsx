import React, { useState } from 'react';
import { GuestCompatibility } from '../data/types';
import './OptimalCombos.css';

interface OptimalCombosProps {
  combos: GuestCompatibility[];
  onSelectCombo: (combo: GuestCompatibility) => void;
}

export const OptimalCombos: React.FC<OptimalCombosProps> = ({ combos, onSelectCombo }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={`optimal-combos ${isExpanded ? 'expanded' : ''}`}>
      <div className="combos-header" onClick={() => setIsExpanded(!isExpanded)}>
        <div>
          <h3>Top Guest Combinations</h3>
          <p className="subtitle">Click a combination to auto-select those guests</p>
        </div>
        <span className="expand-arrow">{isExpanded ? '▲' : '▼'}</span>
      </div>

      <div className="combos-list">
        {combos.map((combo, index) => (
          <div
            key={index}
            className="combo-card"
            onClick={() => onSelectCombo(combo)}
          >
            <div className="combo-header">
              <span className="combo-rank">#{index + 1}</span>
              <span className={`combo-score ${combo.score >= 0 ? 'positive' : 'negative'}`}>
                Score: {combo.score > 0 ? '+' : ''}{combo.score}
              </span>
            </div>

            <div className="combo-guests">
              {combo.guests.map(guest => (
                <span key={guest.id} className="guest-chip">
                  {guest.name}
                </span>
              ))}
            </div>

            {combo.synergies.length > 0 && (
              <div className="combo-synergies">
                <span className="synergy-label">Synergies:</span>
                {combo.synergies.slice(0, 3).map((syn, i) => (
                  <span key={i} className="synergy-item">{syn}</span>
                ))}
                {combo.synergies.length > 3 && (
                  <span className="more-items">+{combo.synergies.length - 3} more</span>
                )}
              </div>
            )}

            {combo.conflicts.length > 0 && (
              <div className="combo-conflicts">
                <span className="conflict-label">Conflicts:</span>
                {combo.conflicts.slice(0, 2).map((conf, i) => (
                  <span key={i} className="conflict-item">{conf}</span>
                ))}
                {combo.conflicts.length > 2 && (
                  <span className="more-items">+{combo.conflicts.length - 2} more</span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
