// src/sections/Tracks.jsx
// Mission-control console: a channel rail beside a shared briefing panel.
// Track copy lives in content/tracks.js.

import React, { useId, useState } from 'react';
import { FaAtom, FaBrain, FaCoins, FaGamepad, FaGlobeAmericas, FaRocket } from 'react-icons/fa';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { TRACKS, TRACKS_INTRO } from '../content/tracks.js';
import './Tracks.css';

// The `icon` keys used in content/tracks.js. Add a line here to offer another icon.
const TRACK_ICONS = {
  brain: FaBrain,
  atom: FaAtom,
  coins: FaCoins,
  globe: FaGlobeAmericas,
  gamepad: FaGamepad,
  rocket: FaRocket,
};

const channelId = (index) => String(index + 1).padStart(2, '0');

const Tracks = ({ eyebrow }) => {
  const [activeId, setActiveId] = useState(TRACKS[0]?.id ?? null);
  const panelId = useId();
  const activeIndex = Math.max(
    0,
    TRACKS.findIndex((track) => track.id === activeId)
  );
  const activeTrack = TRACKS[activeIndex] ?? TRACKS[0];
  const ActiveIcon = TRACK_ICONS[activeTrack?.icon] ?? FaRocket;

  return (
    <>
      <SectionHeading eyebrow={eyebrow} title={TRACKS_INTRO.title} lead={TRACKS_INTRO.lead} />

      <Reveal className="tracks-console">
        <div className="tracks-rail">
          <p className="tracks-rail-label" aria-hidden="true">
            <span>Channel bank</span>
            <span>{TRACKS.length} online</span>
          </p>
          <div className="tracks-selector" role="group" aria-label="Hackathon tracks">
            {TRACKS.map((track, index) => {
              const Icon = TRACK_ICONS[track.icon] ?? FaRocket;
              const isActive = track.id === activeTrack?.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  className={`track-select${isActive ? ' is-active' : ''}`}
                  style={{ '--track-accent': `var(--accent-${track.accent})` }}
                  aria-pressed={isActive}
                  aria-controls={panelId}
                  onClick={() => setActiveId(track.id)}
                >
                  <span className="track-select-channel" aria-hidden="true">
                    {channelId(index)}
                  </span>
                  <span className={`track-planet track-planet--${track.motion}`} aria-hidden="true">
                    <span className="track-planet-body">
                      <Icon />
                    </span>
                  </span>
                  <span className="track-select-label">{track.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>

        {activeTrack && (
          <article
            id={panelId}
            className="tracks-panel"
            style={{ '--track-accent': `var(--accent-${activeTrack.accent})` }}
            key={activeTrack.id}
            aria-live="polite"
          >
            <header className="tracks-panel-meta">
              <span>Mission brief // CH-{channelId(activeIndex)}</span>
              <span className="tracks-panel-status">
                <span className="tracks-panel-status-dot" aria-hidden="true" />
                Signal locked
              </span>
            </header>

            <div className="tracks-panel-body">
              <div className="tracks-panel-copy">
                <h3 className="track-name">{activeTrack.name}</h3>
                <p className="track-tagline">{activeTrack.tagline}</p>
                <p className="tracks-panel-description">{activeTrack.description}</p>

                {activeTrack.focus?.length > 0 && (
                  <div className="track-focus-block">
                    <p className="track-focus-label" aria-hidden="true">
                      Focus vectors
                    </p>
                    <ul className="track-focus">
                      {activeTrack.focus.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="tracks-panel-art" aria-hidden="true">
                <div className="tracks-reticle">
                  <span className={`track-planet track-planet--${activeTrack.motion}`}>
                    <span className="track-planet-body">
                      <ActiveIcon />
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </article>
        )}
      </Reveal>
    </>
  );
};

export default Tracks;
