import React from 'react';
import './CompatibilityPanel.css';

interface CompatibilityPanelProps {
  conflicts: string[];
  synergies: string[];
  compatibilityScore: number;
}

export const CompatibilityPanel: React.FC<CompatibilityPanelProps> = ({
  conflicts,
  synergies,
  compatibilityScore,
}) => {
  return (
    <div className="compatibility-panel">
      <h3>Guest Compatibility Analysis</h3>

      <div className="compatibility-score">
        <span className="label">Compatibility Score:</span>
        <span className={`score ${compatibilityScore >= 0 ? 'positive' : 'negative'}`}>
          {compatibilityScore > 0 ? '+' : ''}{compatibilityScore}
        </span>
      </div>

      <div className="compatibility-details">
        <div className="synergies-section">
          <h4>Synergies ({synergies.length})</h4>
          {synergies.length > 0 ? (
            <ul>
              {synergies.map((syn, i) => (
                <li key={i} className="synergy">{syn}</li>
              ))}
            </ul>
          ) : (
            <p className="empty-message">No synergies found</p>
          )}
        </div>

        <div className="conflicts-section">
          <h4>Conflicts ({conflicts.length})</h4>
          {conflicts.length > 0 ? (
            <ul>
              {conflicts.map((conf, i) => (
                <li key={i} className="conflict">{conf}</li>
              ))}
            </ul>
          ) : (
            <p className="empty-message">No conflicts found</p>
          )}
        </div>
      </div>
    </div>
  );
};
