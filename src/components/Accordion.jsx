// src/components/Accordion.jsx
// A list of questions that expand to show their answers, one open at a time.
// Used by the FAQ section, the mini-event page and the Startup Launchpad rules.
//
// Props:
//   idPrefix  unique text used to build element ids (e.g. "faq-general")
//   items     [{ question, answer, bullets }]
//               answer   a string, or a list mixing strings and links:
//                        ['See the ', { text: 'parking map', href: 'https://…' }, '.']
//                        Links starting with # jump to a section of this site.
//               bullets  optional list of strings shown under the answer
//   headingAs  heading tag for each question: 'h3' (default), or 'h4' when the
//              list sits under an h3 of its own

import React, { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import './Accordion.css';

const renderBold = (text) => {
  if (!text.includes('**')) return text;
  return text
    .split('**')
    .map((part, index) => (index % 2 === 1 ? <strong key={index}>{part}</strong> : part));
};

const renderAnswer = (answer) =>
  (Array.isArray(answer) ? answer : [answer]).map((part, index) => {
    if (typeof part === 'string') return <React.Fragment key={index}>{renderBold(part)}</React.Fragment>;
    const isExternal = /^https?:/.test(part.href);
    return (
      <a
        key={index}
        href={part.href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
      >
        {part.text}
      </a>
    );
  });

const Accordion = ({ idPrefix, items, headingAs = 'h3' }) => {
  const HeadingTag = headingAs;
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <ul className="accordion">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `${idPrefix}-${index}`;
        return (
          <li key={item.question} className={`accordion-item${isOpen ? ' is-open' : ''}`}>
            <HeadingTag className="accordion-question">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span>{item.question}</span>
                <FaChevronDown className="accordion-chevron" aria-hidden="true" />
              </button>
            </HeadingTag>
            <div id={panelId} className="accordion-panel">
              <div className="accordion-panel-inner">
                {item.answer && <p>{renderAnswer(item.answer)}</p>}
                {item.bullets?.length > 0 && (
                  <ul className="accordion-bullets">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default Accordion;
