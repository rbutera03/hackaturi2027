// src/sections/Tracks.jsx
// Mission-control console: a channel rail beside a shared briefing panel.
// Side activities sit under a divider at the bottom of the rail.
// Track and activity copy lives in content/tracks.js.

import React, { useEffect, useId, useRef, useState } from 'react';
import {
  FaAtom,
  FaBrain,
  FaCoins,
  FaGamepad,
  FaGlobeAmericas,
  FaQuestionCircle,
  FaRocket,
  FaShieldAlt,
} from 'react-icons/fa';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { ACTIVITIES, ACTIVITY_COPY, TRACKS, TRACKS_HELP, TRACKS_INTRO } from '../content/tracks.js';
import './Tracks.css';

// The `icon` keys used in content/tracks.js. Add a line here to offer another icon.
const TRACK_ICONS = {
  brain: FaBrain,
  atom: FaAtom,
  coins: FaCoins,
  globe: FaGlobeAmericas,
  gamepad: FaGamepad,
  rocket: FaRocket,
  shield: FaShieldAlt,
};

const channelId = (index) => String(index + 1).padStart(2, '0');

// One button in the rail. `tag` is the small marker before the planet:
// a channel number for tracks, a star for activities.
const TrackSelect = ({ item, tag, isActive, panelId, onSelect }) => {
  const Icon = TRACK_ICONS[item.icon] ?? FaRocket;
  return (
    <button
      type="button"
      className={`track-select${isActive ? ' is-active' : ''}`}
      style={{ '--track-accent': `var(--accent-${item.accent})` }}
      aria-pressed={isActive}
      aria-controls={panelId}
      onClick={() => onSelect(item.id)}
    >
      <span className="track-select-channel" aria-hidden="true">
        {tag}
      </span>
      <span className={`track-planet track-planet--${item.motion}`} aria-hidden="true">
        <span className="track-planet-body">
          <Icon />
        </span>
      </span>
      <span className="track-select-label">{item.shortName}</span>
    </button>
  );
};

// The "?" beside the section lead. The note shows while a mouse is over it, and
// a click, tap or Enter/Space keeps it open until the next one. Escape or a
// press anywhere else closes it.
const TracksHelp = () => {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const wrapRef = useRef(null);
  const tipId = useId();
  const isOpen = hovered || pinned;

  useEffect(() => {
    if (!isOpen) return undefined;
    const onPointerDown = (event) => {
      if (!wrapRef.current?.contains(event.target)) setPinned(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setHovered(false);
        setPinned(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  // Touch has no hover, so only a mouse or pen opens the note this way.
  const onPointerEnter = (event) => {
    if (event.pointerType !== 'touch') setHovered(true);
  };

  return (
    <span
      className="tracks-help"
      ref={wrapRef}
      onPointerEnter={onPointerEnter}
      onPointerLeave={() => setHovered(false)}
    >
      <button
        type="button"
        className="tracks-help-button"
        aria-label={TRACKS_HELP.label}
        aria-expanded={isOpen}
        aria-controls={tipId}
        onClick={() => setPinned((value) => !value)}
      >
        <FaQuestionCircle aria-hidden="true" />
      </button>
      {/* Stays in the page while empty so screen readers announce the text when it appears. */}
      <span id={tipId} className="tracks-help-tip" role="status">
        {isOpen && TRACKS_HELP.text}
      </span>
    </span>
  );
};

const Tracks = ({ eyebrow }) => {
  const [activeId, setActiveId] = useState(TRACKS[0]?.id ?? null);
  const panelId = useId();
  const active = [...TRACKS, ...ACTIVITIES].find((item) => item.id === activeId) ?? TRACKS[0];
  // -1 when the selected item is an activity rather than a numbered track.
  const trackIndex = TRACKS.indexOf(active);
  const isActivity = trackIndex === -1;
  const ActiveIcon = TRACK_ICONS[active?.icon] ?? FaRocket;

  return (
    <>
      <SectionHeading
        eyebrow={eyebrow}
        title={TRACKS_INTRO.title}
        lead={
          <span className="tracks-lead">
            {TRACKS_INTRO.lead}
            <TracksHelp />
          </span>
        }
      />

      <Reveal className="tracks-console">
        <div className="tracks-rail">
          <p className="tracks-rail-label" aria-hidden="true">
            <span>Channel bank</span>
            <span>{TRACKS.length} online</span>
          </p>
          <div className="tracks-selector" role="group" aria-label="Hackathon tracks">
            {TRACKS.map((track, index) => (
              <TrackSelect
                key={track.id}
                item={track}
                tag={channelId(index)}
                isActive={track.id === active?.id}
                panelId={panelId}
                onSelect={setActiveId}
              />
            ))}
          </div>

          {ACTIVITIES.length > 0 && (
            <div className="tracks-activities">
              <p className="tracks-rail-divider" aria-hidden="true">
                {ACTIVITY_COPY.label}
              </p>
              <div className="tracks-selector" role="group" aria-label="Side activities">
                {ACTIVITIES.map((activity) => (
                  <TrackSelect
                    key={activity.id}
                    item={activity}
                    tag={'\u2726'}
                    isActive={activity.id === active?.id}
                    panelId={panelId}
                    onSelect={setActiveId}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {active && (
          <article
            id={panelId}
            className="tracks-panel"
            style={{ '--track-accent': `var(--accent-${active.accent})` }}
            key={active.id}
            aria-live="polite"
          >
            <header className="tracks-panel-meta">
              <span>
                {isActivity ? `${ACTIVITY_COPY.label} brief` : `Mission brief // CH-${channelId(trackIndex)}`}
              </span>
              <span className="tracks-panel-status">
                <span className="tracks-panel-status-dot" aria-hidden="true" />
                {active.comingSoon ? 'Details pending' : 'Signal locked'}
              </span>
            </header>

            <div className="tracks-panel-body">
              <div className="tracks-panel-copy">
                <h3 className="track-name">{active.name}</h3>

                {active.comingSoon ? (
                  <>
                    <p className="track-tagline">{ACTIVITY_COPY.comingSoon}</p>
                    {/* Stand-ins for the hidden description and focus chips. */}
                    <div className="track-redacted" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="track-focus-block" aria-hidden="true">
                      <p className="track-focus-label">Focus vectors</p>
                      <ul className="track-focus">
                        <li>???</li>
                        <li>???</li>
                        <li>???</li>
                      </ul>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="track-tagline">{active.tagline}</p>
                    <p className="tracks-panel-description">{active.description}</p>

                    {active.focus?.length > 0 && (
                      <div className="track-focus-block">
                        <p className="track-focus-label" aria-hidden="true">
                          Focus vectors
                        </p>
                        <ul className="track-focus">
                          {active.focus.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="tracks-panel-art" aria-hidden="true">
                <div className="tracks-reticle">
                  <span className={`track-planet track-planet--${active.motion}`}>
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
