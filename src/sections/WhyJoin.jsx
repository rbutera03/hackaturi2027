// src/sections/WhyJoin.jsx
// Persuasive pitch to join: compact benefit list on the left, longer pitch +
// Register + stats on the right. Copy lives in content/whyJoin.js.

import React from 'react';
import {
  FaArrowRight,
  FaChalkboardTeacher,
  FaHandshake,
  FaHeart,
  FaLaptopCode,
  FaLightbulb,
  FaTrophy,
  FaUsers,
} from 'react-icons/fa';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { REGISTRATION_URL } from '../content/site.js';
import { REASONS, STATS, WHY_JOIN_INTRO } from '../content/whyJoin.js';
import './WhyJoin.css';

// The `icon` keys used in content/whyJoin.js. Add a line here to offer another icon.
const REASON_ICONS = {
  build: FaLaptopCode,
  people: FaUsers,
  learn: FaLightbulb,
  network: FaHandshake,
  workshop: FaChalkboardTeacher,
  prize: FaTrophy,
  community: FaHeart,
};

const WhyJoin = ({ eyebrow }) => (
  <>
    <SectionHeading eyebrow={eyebrow} title={WHY_JOIN_INTRO.title} lead={WHY_JOIN_INTRO.lead} />

    <div className="why-layout">
      <Reveal as="ul" className="why-benefits">
        {REASONS.map((reason) => {
          const Icon = REASON_ICONS[reason.icon] ?? FaLightbulb;
          return (
            <li key={reason.title} className="why-benefit">
              <span className="why-benefit-icon" aria-hidden="true">
                <Icon />
              </span>
              <div>
                <h3>{reason.title}</h3>
                <p>{reason.body}</p>
              </div>
            </li>
          );
        })}
      </Reveal>

      <Reveal className="why-pitch" delay={80}>
        <div className="why-pitch-text">
          {WHY_JOIN_INTRO.pitch.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
        {REGISTRATION_URL && (
          <a
            className="btn btn--primary"
            href={REGISTRATION_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {WHY_JOIN_INTRO.cta} <FaArrowRight aria-hidden="true" />
          </a>
        )}

        {STATS.items.length > 0 && (
          <div className="why-stats">
            <h3 className="why-stats-heading">{STATS.heading}</h3>
            <dl className="why-stats-list">
              {STATS.items.map((stat) => (
                <div key={stat.label} className="why-stat">
                  <dt>{stat.label}</dt>
                  <dd className="text-gradient">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </Reveal>
    </div>
  </>
);

export default WhyJoin;
