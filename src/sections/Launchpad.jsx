// src/sections/Launchpad.jsx
// The Startup Launchpad briefing: the second tab of the Tracks section. It
// fills the same console as the tracks, with its own four tabs in the rail
// (Overview, How it works, Tips, Rules) and the selected one in the pane.
// All of the wording is in content/launchpad.js. Styles: Tracks.css.

import React, { useId, useState } from 'react';
import { FaClipboardList, FaLightbulb, FaRocket, FaRoute } from 'react-icons/fa';
import Accordion from '../components/Accordion.jsx';
import { LAUNCHPAD } from '../content/launchpad.js';

// One icon per tab id in LAUNCHPAD.tabs.
const TAB_ICONS = {
  overview: FaRocket,
  how: FaRoute,
  tips: FaLightbulb,
  rules: FaClipboardList,
};

const twoDigits = (index) => String(index + 1).padStart(2, '0');

// The rules in the shape the Accordion expects, numbered 1, 2, 3…
const RULE_ITEMS = LAUNCHPAD.rules.items.map((rule, index) => ({
  question: `${index + 1}. ${rule.title}`,
  answer: rule.body,
}));

const withLogo = (text) => {
  const { logo } = LAUNCHPAD;
  if (!logo || !text.includes(logo.word)) return text;
  return text.split(logo.word).map((part, index) => (
    <React.Fragment key={index}>
      {index > 0 && <img className="launchpad-logo" src={logo.src} alt={logo.word} />}
      {part}
    </React.Fragment>
  ));
};

// A piece of Launchpad text with **bold** phrases and the sponsor's logo in
// place of its name (LAUNCHPAD.logo). The name stays as the image's alt text.
export const LaunchpadText = ({ text }) => {
  if (!text.includes('**')) return withLogo(text);
  return text.split('**').map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index}>{withLogo(part)}</strong>
    ) : (
      <React.Fragment key={index}>{withLogo(part)}</React.Fragment>
    ),
  );
};

const Overview = () => {
  const { title, tagline, hook, chips, paragraphs } = LAUNCHPAD.overview;
  return (
    <div className="tracks-panel-body">
      <div className="tracks-panel-copy">
        <h3 className="track-name">
          <LaunchpadText text={title} />
        </h3>
        <p className="track-tagline">
          <LaunchpadText text={tagline} />
        </p>
        <p className="launchpad-hook">
          <LaunchpadText text={hook} />
        </p>
        <ul className="track-focus">
          {chips.map((chip) => (
            <li key={chip}>{chip}</li>
          ))}
        </ul>
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="tracks-panel-description">
            <LaunchpadText text={paragraph} />
          </p>
        ))}
      </div>

      <div className="tracks-panel-art" aria-hidden="true">
        <div className="tracks-reticle">
          <span className="track-planet track-planet--launch">
            <span className="track-planet-body">
              <FaRocket />
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};

const HowItWorks = () => {
  const { title, intro, steps, note } = LAUNCHPAD.how;
  return (
    <div className="tracks-panel-body tracks-panel-body--wide">
      <div className="tracks-panel-copy">
        <h3 className="track-name">
          <LaunchpadText text={title} />
        </h3>
        <p className="tracks-panel-description">
          <LaunchpadText text={intro} />
        </p>
        <ol className="launchpad-steps">
          {steps.map((step) => (
            <li key={step.name} className="launchpad-step">
              <h4>
                <span className="launchpad-step-name">{step.name}</span>
                <LaunchpadText text={step.title} />
              </h4>
              <p>
                <LaunchpadText text={step.body} />
              </p>
            </li>
          ))}
        </ol>
        <p className="launchpad-note">
          <strong>{note.title}</strong> <LaunchpadText text={note.body} />
        </p>
      </div>
    </div>
  );
};

const Tips = () => {
  const { title, intro, items } = LAUNCHPAD.tips;
  return (
    <div className="tracks-panel-body tracks-panel-body--wide">
      <div className="tracks-panel-copy">
        <h3 className="track-name">
          <LaunchpadText text={title} />
        </h3>
        <p className="tracks-panel-description">
          <LaunchpadText text={intro} />
        </p>
        <ol className="launchpad-tips">
          {items.map((tip, index) => (
            <li key={tip.title} className="launchpad-tip">
              <span className="launchpad-tip-number" aria-hidden="true">
                {twoDigits(index)}
              </span>
              <div>
                <h4>
                  <LaunchpadText text={tip.title} />
                </h4>
                <p>
                  <LaunchpadText text={tip.body} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

const Rules = () => {
  const { title, intro } = LAUNCHPAD.rules;
  const introParagraphs = Array.isArray(intro) ? intro : [intro];
  const idPrefix = useId();
  return (
    <div className="tracks-panel-body tracks-panel-body--wide">
      <div className="tracks-panel-copy">
        <h3 className="track-name">
          <LaunchpadText text={title} />
        </h3>
        {introParagraphs.map((paragraph, index) => (
          <p
            key={paragraph}
            className={`tracks-panel-description${index > 0 ? ' launchpad-rules-callout' : ''}`}
          >
            <LaunchpadText text={paragraph} />
          </p>
        ))}
        <div className="launchpad-rules">
          <Accordion idPrefix={`${idPrefix}rule`} items={RULE_ITEMS} headingAs="h4" />
        </div>
      </div>
    </div>
  );
};

// The pane shown for each tab id in LAUNCHPAD.tabs.
const PANES = {
  overview: Overview,
  how: HowItWorks,
  tips: Tips,
  rules: Rules,
};

const Launchpad = () => {
  const [tabId, setTabId] = useState(LAUNCHPAD.tabs[0].id);
  const panelId = useId();
  const Pane = PANES[tabId] ?? Overview;
  const accent = { '--track-accent': `var(--accent-${LAUNCHPAD.accent})` };

  return (
    <>
      <div className="tracks-rail">
        <p className="tracks-rail-label" aria-hidden="true">
          <span>Launchpad</span>
          <span>{LAUNCHPAD.tabs.length} sections</span>
        </p>
        <div
          className="tracks-selector tracks-selector--four"
          role="group"
          aria-label="Startup Launchpad sections"
        >
          {LAUNCHPAD.tabs.map((tab) => {
            const Icon = TAB_ICONS[tab.id] ?? FaRocket;
            const isActive = tab.id === tabId;
            return (
              <button
                key={tab.id}
                type="button"
                className={`track-select track-select--plain${isActive ? ' is-active' : ''}`}
                style={accent}
                aria-pressed={isActive}
                aria-controls={panelId}
                onClick={() => setTabId(tab.id)}
              >
                <span className="track-select-icon" aria-hidden="true">
                  <Icon />
                </span>
                <span className="track-select-label">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <article id={panelId} className="tracks-panel" style={accent} key={tabId}>
        <header className="tracks-panel-meta">
          <span>{LAUNCHPAD.meta.program}</span>
          <span className="tracks-panel-status">
            <span className="tracks-panel-status-dot" aria-hidden="true" />
            {LAUNCHPAD.meta.status}
          </span>
        </header>

        <Pane />
      </article>
    </>
  );
};

export default Launchpad;
