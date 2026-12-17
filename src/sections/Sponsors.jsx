// src/sections/Sponsors.jsx
// Sponsors, partners and donors, with the "become a sponsor" CTA at the end
// of the crawl.
//
// ONLY entries marked confirmed: true in content/sponsors.js are displayed.
// With none confirmed, an "announcing soon" card is shown instead of logos.
// Logos crawl upward behind a soft fade. Auto-play is toggled by
// SPONSORSHIP.autoScroll in content/sponsors.js. While hovered or focused,
// motion pauses and the wheel scrubs a single pass only — clamped so you
// cannot scroll past the first or last section.
//
// On touch / small screens there is no hover or wheel to scrub with, so
// Sponsors.css drops the fixed-height viewport and lays the logos out in
// normal page flow instead; the crawl (and its wheel handler) is disabled
// there so a swipe always scrolls the page.

import React, { useEffect, useId, useRef, useState } from 'react';
import { FaEnvelope, FaExternalLinkAlt, FaHeart, FaInfoCircle } from 'react-icons/fa';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { DONORS, SPONSORS, SPONSORS_COPY, SPONSORSHIP, SPONSOR_TIERS } from '../content/sponsors.js';
import { CONTACT } from '../content/site.js';
import './Sponsors.css';

const confirmedSponsors = SPONSORS.filter((sponsor) => sponsor.confirmed === true);
const confirmedDonors = DONORS.filter((donor) => donor.confirmed === true);

// Tiers that have at least one confirmed sponsor, in display order.
const visibleTiers = SPONSOR_TIERS.map((tier) => ({
  ...tier,
  sponsors: confirmedSponsors.filter((sponsor) => sponsor.tier === tier.id),
})).filter((tier) => tier.sponsors.length > 0);

const AUTO_SPEED = 28; // px per second upward

const SponsorLogo = ({ sponsor }) => {
  // No logo file yet (or it fails to load): show the name as readable
  // text instead of the <img> alt text, which is pale on the plate's
  // light centre and washes out (see .sponsor-plate-name in Sponsors.css).
  const [logoMissing, setLogoMissing] = useState(!sponsor.logo);
  const noteId = useId();
  const content =
    logoMissing || !sponsor.logo ? (
      <span className="sponsor-plate-name">{sponsor.name}</span>
    ) : (
      <img src={sponsor.logo} alt={sponsor.name} loading="lazy" onError={() => setLogoMissing(true)} />
    );
  const describedBy = sponsor.hoverNote ? noteId : undefined;
  const badge = sponsor.hoverNote && (
    <span className="sponsor-plate-badge" aria-hidden="true">
      <FaInfoCircle size={13} />
    </span>
  );
  const plate = sponsor.url ? (
    <a
      className="sponsor-plate"
      href={sponsor.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-describedby={describedBy}
    >
      {content}
      {badge}
    </a>
  ) : (
    <span className="sponsor-plate" aria-describedby={describedBy}>
      {content}
      {badge}
    </span>
  );
  // The note sits beside the plate, not inside it: the plate's clip-path
  // would clip anything drawn outside its beveled shape.
  return (
    <>
      {plate}
      {sponsor.hoverNote && (
        <span className="sponsor-plate-note" id={noteId} role="tooltip">
          {sponsor.hoverNote}
        </span>
      )}
    </>
  );
};

const SponsorContact = ({ ctaRef }) => (
  <div id="sponsor-us" className="sponsor-us" ref={ctaRef}>
    <div className="sponsor-contact">
      <div>
        <h4>{SPONSORSHIP.contactTitle}</h4>
        <p>{SPONSORSHIP.platinum}</p>
      </div>
      <div className="sponsor-contact-actions">
        <div className="sponsor-contact-actions-row">
          <a
            className="btn btn--primary"
            href={SPONSORSHIP.infoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {SPONSORSHIP.infoLabel} <FaExternalLinkAlt aria-hidden="true" />
          </a>
          {CONTACT.donateUrl && (
            <a className="btn btn--secondary" href={CONTACT.donateUrl} target="_blank" rel="noopener noreferrer">
              <FaHeart aria-hidden="true" /> Make a donation
            </a>
          )}
        </div>
        <a
          className="btn btn--ghost sponsor-contact-email"
          href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(SPONSORSHIP.title)}`}
        >
          <FaEnvelope aria-hidden="true" /> {CONTACT.email}
        </a>
      </div>
    </div>
  </div>
);

const Sponsors = ({ eyebrow }) => {
  const nothingConfirmed = visibleTiers.length === 0 && confirmedDonors.length === 0;
  const hasLogos = !nothingConfirmed;
  const autoScroll = SPONSORSHIP.autoScroll !== false;

  const stageRef = useRef(null);
  const crawlRef = useRef(null);
  const setRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    if (!hasLogos) return undefined;

    const stage = stageRef.current;
    const crawl = crawlRef.current;
    const firstSet = setRef.current;
    const cta = ctaRef.current;
    if (!stage || !crawl || !firstSet) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Manual scrub still works when auto-scroll is off; only the free-run loop is skipped.
    const canAutoScroll = autoScroll && !reduceMotion;
    // Mirrors the touch / small-screen block at the end of Sponsors.css:
    // there the logos are in normal page flow, so never transform them and
    // never intercept scrolling. Re-checked in measure() (via ResizeObserver
    // / media change) so rotating or resizing across the breakpoint works.
    const staticQuery = window.matchMedia('(max-width: 640px), (hover: none) and (pointer: coarse)');
    let staticLayout = staticQuery.matches;

    let offset = 0;
    let contentHeight = firstSet.offsetHeight;
    let maxOffset = 0;
    let hovering = false;
    let frame = 0;
    let lastTime = performance.now();

    const apply = () => {
      crawl.style.transform = `translateY(${-offset}px)`;
    };

    // Manual scrub: one pass only — stop at the first and last section.
    const clampForScrub = () => {
      offset = Math.min(Math.max(offset, 0), maxOffset);
    };

    const measure = () => {
      staticLayout = staticQuery.matches;
      if (staticLayout) offset = 0;
      contentHeight = firstSet.offsetHeight;
      // Stop short of the bottom fade so the CTA is not parked in the blur.
      const fadeBand = stage.clientHeight * 0.1;
      maxOffset = Math.max(0, contentHeight - stage.clientHeight - fadeBand);
      if (hovering || !canAutoScroll) clampForScrub();
      apply();
    };

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (canAutoScroll && !hovering && !staticLayout) {
        offset += AUTO_SPEED * dt;
        apply();

        // Restart once the CTA is halfway off the top of the stage (live layout).
        if (cta) {
          const stageTop = stage.getBoundingClientRect().top;
          const ctaMid = cta.getBoundingClientRect().top + cta.offsetHeight / 2;
          if (ctaMid <= stageTop) {
            offset = 0;
            apply();
          }
        } else if (contentHeight > 0 && offset >= contentHeight) {
          offset = 0;
          apply();
        }
      }

      frame = requestAnimationFrame(tick);
    };

    const onPointerEnter = () => {
      hovering = true;
      clampForScrub();
      apply();
    };

    const onPointerLeave = () => {
      hovering = false;
      lastTime = performance.now();
    };

    const onWheel = (event) => {
      // In the static (touch / small-screen) layout the page owns scrolling.
      if (staticLayout || !hovering) return;

      const dy = event.deltaY;
      const atTop = offset <= 0;
      const atBottom = offset >= maxOffset;
      // At either end, release the wheel so the page can keep scrolling.
      if ((atTop && dy < 0) || (atBottom && dy > 0)) return;

      event.preventDefault();
      offset += dy;
      clampForScrub();
      apply();
    };

    measure();
    apply();
    frame = requestAnimationFrame(tick);

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(firstSet);
    resizeObserver.observe(stage);
    if (cta) resizeObserver.observe(cta);

    const onFocusOut = (event) => {
      if (!stage.contains(event.relatedTarget)) onPointerLeave();
    };

    stage.addEventListener('pointerenter', onPointerEnter);
    stage.addEventListener('pointerleave', onPointerLeave);
    stage.addEventListener('focusin', onPointerEnter);
    stage.addEventListener('focusout', onFocusOut);
    stage.addEventListener('wheel', onWheel, { passive: false });
    staticQuery.addEventListener('change', measure);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      staticQuery.removeEventListener('change', measure);
      stage.removeEventListener('pointerenter', onPointerEnter);
      stage.removeEventListener('pointerleave', onPointerLeave);
      stage.removeEventListener('focusin', onPointerEnter);
      stage.removeEventListener('focusout', onFocusOut);
      stage.removeEventListener('wheel', onWheel);
    };
  }, [hasLogos, autoScroll]);

  return (
    <>
      <SectionHeading eyebrow={eyebrow} title={SPONSORS_COPY.title} platinum={SPONSORS_COPY.platinum} />

      {nothingConfirmed && (
        <>
          <Reveal className="sponsors-empty card">
            <span className="sponsors-empty-orbit" aria-hidden="true" />
            <h3>{SPONSORS_COPY.emptyState.title}</h3>
            <p>{SPONSORS_COPY.emptyState.body}</p>
          </Reveal>
          <SponsorContact />
        </>
      )}

      {hasLogos && (
        <div
          ref={stageRef}
          className="sponsors-constellation"
          tabIndex={0}
          aria-label="Sponsors and partners"
        >
          <div className="sponsors-crawl-stage">
            <div className="sponsors-crawl" ref={crawlRef}>
              <div className="sponsors-crawl-set" ref={setRef}>
                {visibleTiers.map((tier) => (
                  <div key={tier.id} className={`sponsor-tier sponsor-tier--${tier.id}`}>
                    <h3 className="sponsor-tier-label">{tier.label}</h3>
                    <ul className="sponsor-logos">
                      {tier.sponsors.map((sponsor) => (
                        <li key={sponsor.name}>
                          <SponsorLogo sponsor={sponsor} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                {confirmedDonors.length > 0 && (
                  <div className="sponsor-tier">
                    <h3 className="sponsor-tier-label">{SPONSORS_COPY.donorsTitle}</h3>
                    <ul className="donor-list">
                      {confirmedDonors.map((donor) => (
                        <li key={donor.name}>{donor.name}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <SponsorContact ctaRef={ctaRef} />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Sponsors;
