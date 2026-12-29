/**
 * NaxaTV — central business configuration.
 *
 * Every statement the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * rather than guessing. Only enter facts that are true for NaxaTV.
 */

export const site = {
  name: 'NaxaTV',
  shortName: 'NaxaTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Naxa TV', 'Naxa IPTV', 'NaxaTV IPTV', 'Naxa TV IPTV', 'Naxatv', 'naxatv.online'],
  /** Date of the last meaningful content update, used as the sitemap lastmod. */
  contentUpdated: '2026-12-28',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.naxatv.online',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Live sport, news, films and series in up to 4K on the TV, phone and computer you already own.',
  description:
    'NaxaTV is an IPTV service for viewers in the USA, Canada and Europe. Open 50,000+ live channels and 200,000+ on-demand films and series in 4K, with a TV guide, 1 to 3 screens and WhatsApp help around the clock.',
  ogImage: '/og/naxatv-share.png',
  themeColor: '#0f6e68',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hi NaxaTV, I am comparing IPTV plans. Can you help me choose?',
  header: 'Hi NaxaTV, I have a quick question before I order.',
  support: 'Hi NaxaTV, I am stuck on my setup and need help.',
  help: (topic) => `Hi NaxaTV, I went through "${topic}" in the help centre but the problem is still there.`,
  installation: (device) => `Hi NaxaTV, I am setting up the player on my ${device}. Can you guide me?`,
  plan: (planLabel, devices) =>
    `Hi NaxaTV, I want to start the ${planLabel} plan on ${devices} screen${devices > 1 ? 's' : ''}. What is the next step?`,
  planPrice: (planLabel, devices, price) =>
    `Hi NaxaTV, I want to start the ${planLabel} plan on ${devices} screen${devices > 1 ? 's' : ''} (${price}). What is the next step?`,
  channels: 'Hi NaxaTV, could you tell me whether the channels I follow are in the line-up?',
  category: (name) => `Hi NaxaTV, tell me more about the ${name} part of your line-up please.`,
  freeTrial: 'Hi NaxaTV, I would like to try a free trial before I subscribe.',
  reseller: (credits, price) =>
    credits
      ? `Hi NaxaTV, I am considering the ${credits}-credit reseller pack (${price}).`
      : 'Hi NaxaTV, please send me the details of the reseller program.',
  resellerDemo: 'Hi NaxaTV, can I get a look at the reseller panel before I buy credits?',
  footer: 'Hi NaxaTV, I would like to ask your team something.',
};
