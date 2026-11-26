// src/content/getInvolved.js
// The sign-up forms shown as cards in the Get Involved section.
// (Participant registration is not here: it is the Register button at the top
// of the page, and its link is REGISTRATION_URL in content/site.js.)
//
// HOW TO OPEN A FORM: paste its link as the `url`. While `url` is null the card
// shows a disabled "Opening soon" button, so nothing here can point at an
// unapproved or out-of-date form.
//
//   navLabel  short name used in the header's "Get Involved" menu
//   icon      a key of FORM_ICONS in src/sections/GetInvolved.jsx

export const GET_INVOLVED_INTRO = {
  title: 'Get Involved',
  lead: 'There is a seat on this mission for everyone. Find the role that fits you.',
};

export const FORMS = [
  {
    id: 'judge',
    navLabel: 'Judge',
    icon: 'judge',
    title: 'Judge Application',
    description: 'Evaluate projects and celebrate the standout work and innovation created during Hack@URI.',
    cta: 'Apply to judge',
    url: null,
  },
  {
    id: 'mentor',
    navLabel: 'Mentor',
    icon: 'mentor',
    title: 'Mentor Application',
    description: 'Guide participants through technical hurdles and support their creativity throughout the event.',
    cta: 'Apply to mentor',
    url: null,
  },
  {
    id: 'workshop',
    navLabel: 'Workshop',
    icon: 'workshop',
    title: 'Workshop Proposal',
    description: 'Share your technical expertise or industry insight by leading a workshop for our hackers.',
    cta: 'Propose a workshop',
    url: null,
  },
  {
    id: 'sponsor',
    navLabel: 'Sponsor',
    icon: 'sponsor',
    title: 'Sponsorship & Partnership Inquiries',
    description: 'Support the next generation of innovators as a sponsor or community partner.',
    cta: 'Send an inquiry',
    url: null,
    // Adds an "or email us" link under the button, so sponsors can always reach us.
    showEmail: true,
  },
];

// Looks up one form by id (the sponsors section uses it for the inquiry form).
export const getForm = (id) => FORMS.find((form) => form.id === id);
