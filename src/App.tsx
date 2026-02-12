import React, { useState, useMemo, useEffect } from 'react';
import { Guest, SelectedGuests, GuestCompatibility } from './data/types';
import { findOptimalAmenities, analyzeGuestCompatibility, findOptimalGuestCombos } from './utils/optimizer';
import { GuestSelector } from './components/GuestSelector';
import { AtmosphereDisplay } from './components/AtmosphereDisplay';
import { OptimalAmenities } from './components/OptimalAmenities';
import { OptimalCombos } from './components/OptimalCombos';
import { CompatibilityPanel } from './components/CompatibilityPanel';
import './App.css';

function App() {
  const [selectedGuests, setSelectedGuests] = useState<SelectedGuests>({
    slot1: null,
    slot2: null,
    slot3: null,
    slot4: null,
  });

  const [optimalCombos, setOptimalCombos] = useState<GuestCompatibility[]>([]);

  useEffect(() => {
    const combos = findOptimalGuestCombos(10);
    setOptimalCombos(combos);
  }, []);

  const hasSelectedGuests = Object.values(selectedGuests).some(g => g !== null);

  const optimizationResult = useMemo(() => {
    if (!hasSelectedGuests) return null;
    return findOptimalAmenities(selectedGuests);
  }, [selectedGuests, hasSelectedGuests]);

  const compatibilityResult = useMemo(() => {
    if (!hasSelectedGuests) return null;
    return analyzeGuestCompatibility(selectedGuests);
  }, [selectedGuests, hasSelectedGuests]);

  const handleGuestSelect = (slot: 1 | 2 | 3 | 4) => (guest: Guest | null) => {
    setSelectedGuests(prev => ({
      ...prev,
      [`slot${slot}`]: guest,
    }));
  };

  const handleComboSelect = (combo: GuestCompatibility) => {
    setSelectedGuests({
      slot1: combo.guests.find(g => g.slot === 1) || null,
      slot2: combo.guests.find(g => g.slot === 2) || null,
      slot3: combo.guests.find(g => g.slot === 3) || null,
      slot4: combo.guests.find(g => g.slot === 4) || null,
    });
  };

  const clearSelection = () => {
    setSelectedGuests({
      slot1: null,
      slot2: null,
      slot3: null,
      slot4: null,
    });
  };

  return (
    <div className="app">
      <main className="app-main">
        <div className="left-panel">
          <section className="guest-selection-section">
            <div className="section-header">
              <h2>Select Your Guests</h2>
              {hasSelectedGuests && (
                <button className="clear-button" onClick={clearSelection}>
                  Clear All
                </button>
              )}
            </div>
            <GuestSelector slot={1} selectedGuest={selectedGuests.slot1} onSelect={handleGuestSelect(1)} />
            <GuestSelector slot={2} selectedGuest={selectedGuests.slot2} onSelect={handleGuestSelect(2)} />
            <GuestSelector slot={3} selectedGuest={selectedGuests.slot3} onSelect={handleGuestSelect(3)} />
            <GuestSelector slot={4} selectedGuest={selectedGuests.slot4} onSelect={handleGuestSelect(4)} />
          </section>

          <section className="optimal-combos-section">
            <OptimalCombos combos={optimalCombos} onSelectCombo={handleComboSelect} />
          </section>
        </div>

        <div className="right-panel">
          {hasSelectedGuests && optimizationResult && compatibilityResult ? (
            <>
              <AtmosphereDisplay
                atmosphere={optimizationResult.atmosphere}
                title="Optimal Court Atmosphere"
              />

              <OptimalAmenities
                amenities={optimizationResult.amenities}
                totalHappiness={optimizationResult.totalHappiness}
                guestScores={optimizationResult.guestScores}
              />

              <CompatibilityPanel
                conflicts={compatibilityResult.totalConflicts}
                synergies={compatibilityResult.totalSynergies}
                compatibilityScore={compatibilityResult.compatibilityScore}
              />
            </>
          ) : (
            <div className="placeholder-panel">
              <div className="placeholder-content">
                <h2>Welcome to Ember Courtesan!</h2>
                <p>Select guests from the left panel to see optimal amenity recommendations.</p>
                <p>Or click on one of the top guest combinations to auto-fill a highly compatible group.</p>
                <div className="features-list">
                  <div className="feature">
                    <span className="feature-icon">✨</span>
                    <span>Calculate optimal amenities for any guest combination</span>
                  </div>
                  <div className="feature">
                    <span className="feature-icon">🎯</span>
                    <span>See which guests have synergies and conflicts</span>
                  </div>
                  <div className="feature">
                    <span className="feature-icon">📊</span>
                    <span>View the resulting court atmosphere</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>Data sourced from <a href="https://www.wowhead.com/guide/venthyr-covenant-ember-court" target="_blank" rel="noopener noreferrer">Wowhead's Ember Court Guide</a></p>
        <a href="https://github.com/dovydasm/ember-courtesan" target="_blank" rel="noopener noreferrer" className="github-link" aria-label="GitHub">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
          </svg>
        </a>
      </footer>
    </div>
  );
}

export default App;
