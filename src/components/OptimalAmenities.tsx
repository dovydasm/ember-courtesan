import React from 'react';
import { SelectedAmenities, Guest } from '../data/types';
import './OptimalAmenities.css';

interface OptimalAmenitiesProps {
  amenities: SelectedAmenities;
  totalHappiness: number;
  guestScores: { guest: Guest; score: number }[];
}

export const OptimalAmenities: React.FC<OptimalAmenitiesProps> = ({
  amenities,
  totalHappiness,
  guestScores,
}) => {
  const categories = [
    { key: 'refreshments', label: 'Refreshments', amenity: amenities.refreshments },
    { key: 'entertainment', label: 'Entertainment', amenity: amenities.entertainment },
    { key: 'decorations', label: 'Decorations', amenity: amenities.decorations },
    { key: 'security', label: 'Security', amenity: amenities.security },
  ];

  return (
    <div className="optimal-amenities">
      <h3>Optimal Amenities</h3>

      <div className="total-happiness">
        <span className="label">Total Happiness Score:</span>
        <span className={`score ${totalHappiness >= 0 ? 'positive' : 'negative'}`}>
          {totalHappiness > 0 ? '+' : ''}{totalHappiness}
        </span>
      </div>

      <div className="amenities-grid">
        {categories.map(({ key, label, amenity }) => (
          <div key={key} className="amenity-card">
            <div className="amenity-category">{label}</div>
            {amenity ? (
              <>
                <div className="amenity-name">{amenity.name}</div>
                <div className="amenity-description">{amenity.description}</div>
              </>
            ) : (
              <div className="no-amenity">None selected</div>
            )}
          </div>
        ))}
      </div>

      <div className="guest-scores">
        <h4>Individual Guest Happiness</h4>
        <div className="scores-list">
          {guestScores.map(({ guest, score }) => (
            <div key={guest.id} className="guest-score-item">
              <span className="guest-name">{guest.name}</span>
              <span className={`guest-score ${score >= 0 ? 'positive' : 'negative'}`}>
                {score > 0 ? '+' : ''}{score}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
