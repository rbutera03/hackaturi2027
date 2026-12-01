// src/sections/GetInvolved.jsx
// A row of tab buttons above one compact panel. Picking a tab swaps the panel
// to that sign-up form. Forms live in content/getInvolved.js; a form with
// url: null shows a disabled "Opening soon" button.
//
// Each tab has the id "form-<id>", so a link ending in "#form-<id>" opens the
// page with that role selected.

import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import {
  FaChalkboardTeacher,
  FaExternalLinkAlt,
  FaGavel,
  FaHandshake,
  FaHandsHelping,
  FaLaptopCode,
  FaRocket,
} from 'react-icons/fa';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { FORMS, GET_INVOLVED_INTRO } from '../content/getInvolved.js';
import { CONTACT } from '../content/site.js';
import './GetInvolved.css';

// The `icon` keys used in content/getInvolved.js. Add a line here to offer another icon.
const FORM_ICONS = {
  hacker: FaLaptopCode,
  judge: FaGavel,
  mentor: FaHandsHelping,
  workshop: FaChalkboardTeacher,
  sponsor: FaHandshake,
};

// The form a "#form-<id>" address-bar hash points at, if any.
const formIdFromHash = () => {
  const hash = window.location.hash.slice(1);
  if (!hash.startsWith('form-')) return null;
  const id = hash.slice(5);
  return FORMS.some((form) => form.id === id) ? id : null;
};

const GetInvolved = ({ eyebrow }) => {
  const baseId = useId();
  const tabRefs = useRef([]);
  const [activeId, setActiveId] = useState(() => FORMS[0]?.id ?? null);

  const selectForm = useCallback((id) => {
    setActiveId(id);
  }, []);

  // Links such as #form-judge select the matching tab.
  useEffect(() => {
    const syncFromHash = () => {
      const id = formIdFromHash();
      if (id) setActiveId(id);
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const activeIndex = Math.max(
    0,
    FORMS.findIndex((form) => form.id === activeId)
  );
  const activeForm = FORMS[activeIndex] ?? FORMS[0];
  if (!activeForm) return null;

  const Icon = FORM_ICONS[activeForm.icon] ?? FaRocket;
  const tabPanelId = `${baseId}-panel`;

  const onTabKeyDown = (event, index) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft' && event.key !== 'Home' && event.key !== 'End') {
      return;
    }
    event.preventDefault();
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % FORMS.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + FORMS.length) % FORMS.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = FORMS.length - 1;
    selectForm(FORMS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <>
      <SectionHeading eyebrow={eyebrow} title={GET_INVOLVED_INTRO.title} lead={GET_INVOLVED_INTRO.lead} />

      <Reveal className="involve-block">
        <div className="involve-tabs" role="tablist" aria-label="Ways to get involved">
          {FORMS.map((form, index) => {
            const selected = form.id === activeForm.id;
            return (
              <button
                key={form.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`form-${form.id}`}
                className={`involve-tab${selected ? ' is-active' : ''}`}
                aria-selected={selected}
                aria-controls={tabPanelId}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectForm(form.id)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
              >
                {form.navLabel}
              </button>
            );
          })}
        </div>

        <div
          className="involve-panel card"
          role="tabpanel"
          id={tabPanelId}
          aria-labelledby={`form-${activeForm.id}`}
        >
          <span className="involve-icon" aria-hidden="true">
            <Icon />
          </span>

          <div className="involve-copy">
            <h3>{activeForm.title}</h3>
            <p>{activeForm.description}</p>
          </div>

          <div className="involve-actions">
            {activeForm.url ? (
              <a className="btn btn--primary" href={activeForm.url} target="_blank" rel="noopener noreferrer">
                {activeForm.cta} <FaExternalLinkAlt aria-hidden="true" />
              </a>
            ) : (
              <button type="button" className="btn" disabled>
                Opening soon
              </button>
            )}
            {activeForm.showEmail && (
              <p className="involve-email">
                {activeForm.url ? 'Or email' : 'In the meantime, email'}{' '}
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </p>
            )}
          </div>
        </div>
      </Reveal>
    </>
  );
};

export default GetInvolved;
