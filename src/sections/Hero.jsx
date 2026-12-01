// src/sections/Hero.jsx
// The top of the home page: event name, date, tagline, countdown and main buttons,
// beside the astronaut ram. All text comes from EVENT in content/site.js.
//
// - The Register button links to REGISTRATION_URL in content/site.js. While
//   that is null the button is disabled and reads "Registration opening soon".
// - Set HERO_CALLOUT in content/site.js to replace the countdown with a message
//   (used after the event).

import React, { useEffect, useRef } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import Countdown from '../components/Countdown.jsx';
import { EVENT, HERO_CALLOUT, REGISTRATION_URL } from '../content/site.js';
import { MINI_EVENT, MINI_EVENT_HASH } from '../content/miniEvent.js';
import spaceRam from '../assets/space-ram.webp';
import './Hero.css';

const Hero = () => {
  const artRef = useRef(null);

  // The art leans toward the mouse, and swiping over the ram spins it with
  // soft zero-g momentum. On load the ram drifts a little to show it can be
  // spun. All skipped on touch and for reduced-motion visitors.
  useEffect(() => {
    const art = artRef.current;
    const canTilt =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!art || !canTilt) return undefined;

    const SENSITIVITY = 0.18;
    const FRICTION = 0.988;
    const MAX_VELOCITY = 6;
    const MIN_VELOCITY = 0.015;
    // Degrees the ram drifts on page load, as a hint that it can be spun.
    const INTRO_SPIN = 60;

    let tiltFrame = 0;
    let spinFrame = 0;
    let lastX = null;
    let lastY = null;
    let dragging = false;

    // Intro: the ram starts tilted with a little momentum and coasts upright.
    // The start angle is exactly what that momentum covers before it dies out.
    let velocity = INTRO_SPIN * (1 - FRICTION);
    let spin = 0;
    for (let v = velocity; Math.abs(v) > MIN_VELOCITY; v *= FRICTION) spin -= v;
    art.style.setProperty('--spin', spin.toFixed(2));

    const onPointerMove = (event) => {
      if (!tiltFrame) {
        tiltFrame = requestAnimationFrame(() => {
          tiltFrame = 0;
          art.style.setProperty('--tilt-x', (event.clientX / window.innerWidth - 0.5).toFixed(3));
          art.style.setProperty('--tilt-y', (event.clientY / window.innerHeight - 0.5).toFixed(3));
        });
      }

      const rect = art.getBoundingClientRect();
      const over =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (over && lastX !== null) {
        const dx = event.clientX - lastX;
        const dy = event.clientY - lastY;
        velocity += dx * SENSITIVITY + dy * (SENSITIVITY * 0.4);
        if (velocity > MAX_VELOCITY) velocity = MAX_VELOCITY;
        if (velocity < -MAX_VELOCITY) velocity = -MAX_VELOCITY;
      }

      dragging = over;
      lastX = over ? event.clientX : null;
      lastY = over ? event.clientY : null;
    };

    const tick = () => {
      spinFrame = requestAnimationFrame(tick);

      if (Math.abs(velocity) > MIN_VELOCITY) {
        spin += velocity;
        // While swiping, light drag so it tracks the hand; otherwise coast in zero-g.
        velocity *= dragging ? 0.94 : FRICTION;
        art.style.setProperty('--spin', spin.toFixed(2));
      } else if (!dragging) {
        velocity = 0;
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    spinFrame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      cancelAnimationFrame(tiltFrame);
      cancelAnimationFrame(spinFrame);
    };
  }, []);

  return (
    <div className="hero">
      <div className="hero-copy">
        <p className="hero-eyebrow">
          <span>{EVENT.dateDisplay}</span>
          <span>{EVENT.venue}</span>
        </p>

        <h1 className="hero-title">
          {EVENT.name} <span className="text-gradient">{EVENT.year}</span>
        </h1>
        <p className="hero-tagline">{EVENT.tagline}</p>
        <p className="hero-description">{EVENT.description}</p>

        {HERO_CALLOUT ? (
          <div className="hero-callout card">
            <p>{HERO_CALLOUT.text}</p>
            {HERO_CALLOUT.href && (
              <a className="btn btn--secondary" href={HERO_CALLOUT.href}>
                {HERO_CALLOUT.linkLabel} <FaArrowRight aria-hidden="true" />
              </a>
            )}
          </div>
        ) : (
          <Countdown />
        )}

        <div className="hero-actions">
          {REGISTRATION_URL ? (
            <a className="btn btn--primary" href={REGISTRATION_URL} target="_blank" rel="noopener noreferrer">
              Register now! <FaArrowRight aria-hidden="true" />
            </a>
          ) : (
            <button type="button" className="btn" disabled>
              Registration opening soon
            </button>
          )}
          <a className="btn btn--secondary" href="#tracks">
            Explore the tracks
          </a>
          {MINI_EVENT.enabled && (
            <a className="btn btn--ghost" href={MINI_EVENT_HASH}>
              {MINI_EVENT.name} <FaArrowRight aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <div className="hero-art" ref={artRef}>
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-orbit hero-orbit--outer" aria-hidden="true">
          <span className="hero-planet hero-planet--pink" />
          <span className="hero-planet hero-planet--cyan" />
        </div>
        <div className="hero-orbit hero-orbit--inner" aria-hidden="true">
          <span className="hero-planet hero-planet--yellow" />
        </div>
        <div className="hero-ram-wrap">
          <img
            className="hero-ram"
            src={spaceRam}
            alt="The Hack@URI mascot: a ram in an astronaut helmet"
            width="671"
            height="816"
            fetchPriority="high"
          />
        </div>
      </div>

    </div>
  );
};

export default Hero;
