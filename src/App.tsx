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
      </footer>
    </div>
  );
}

export default App;
