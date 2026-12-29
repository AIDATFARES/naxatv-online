export const faqCategories = [
  {
    id: 'basics',
    title: 'About NaxaTV',
    items: [
      { q: 'What is NaxaTV, in plain words?', a: 'NaxaTV is an IPTV service. Instead of an aerial, a satellite dish or a cable box, your TV channels, films and series travel over the internet and play in an app on your screen. You install the app, type in the login we send you, and the channel list loads. Each popular device has its own [setup guide](/installation/).' },
      { q: 'Is the name written NaxaTV, Naxa TV or Naxa IPTV?', a: 'People search for us in several ways: NaxaTV, Naxa TV, Naxa IPTV, NaxaTV IPTV or simply naxatv. All of them lead to the same service, and you are on its official website, naxatv.online.' },
      { q: 'What is included in a subscription?', a: 'Every plan opens 50,000+ live channels, 200,000+ movies and series, 4K and Full HD streams and a TV guide. Plans differ only by length and by how many screens can play together. The [channels page](/channels/) explains how the line-up is arranged.' },
      { q: 'Can I test NaxaTV before buying?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can judge the picture on your own TV and your own broadband.' },
      { q: 'Which countries do you serve?', a: 'NaxaTV is made for homes in the USA, Canada and Europe, and the line-up also holds channels from many other regions. If you live elsewhere, [ask us first](/contact/) and you will get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a plan last?', a: 'You can take 3, 6 or 12 months, each for 1, 2 or 3 screens. The [pricing page](/pricing/) prints the full price and the monthly equivalent on every card.' },
      { q: 'What do you mean by a screen?', a: 'A screen is one device that is playing right now. The app can sit on as many devices as you wish; the plan only limits how many play at the same moment.' },
      { q: 'Is two screens cheaper than two separate plans?', a: 'Yes. Two screens on the same length cost 10% less than two one-screen plans, which helps a shared household.' },
      { q: 'Can I add a screen or extend my plan later?', a: 'In most cases you can. [Message the team](/contact/) with your current plan and they will explain how to add a screen or make the subscription longer.' },
      { q: 'Will my plan renew on its own?', a: 'No. This website keeps no card details, so nothing is ever charged automatically. You choose when to renew, in the WhatsApp chat.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can I watch on?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) covers every one.' },
      { q: 'Which player app should I use?', a: 'That depends on your device. When you order, we suggest an app that runs well on your model, and the [login types answer](/support/getting-started/#login-types) explains what each type of app asks for.' },
      { q: 'Does it work when I am away from home?', a: 'It does. The login works on any internet connection, as long as you stay inside the number of screens in your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and login',
    items: [
      { q: 'How will I receive my login?', a: 'After your order is confirmed we send an Xtream Codes login, an M3U link or a MAG portal address through WhatsApp. The [login types answer](/support/getting-started/#login-types) shows how the three differ.' },
      { q: 'Is it difficult to set up?', a: 'Not really. It takes a few minutes: install a player, type the login and wait while the list loads. Follow the [guide for your device](/installation/) or ask us to talk you through it.' },
      { q: 'Is the TV guide part of the plan?', a: 'Yes. The EPG comes with every plan and shows what is on now and next in apps that support it. If it stays empty, the [empty guide fix](/support/troubleshooting/#empty-guide) normally sorts it out.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Choose a plan on the pricing page or in the [order form](/order/). The team then confirms the payment steps and activates your line in the chat. No payment is taken on this website.' },
      { q: 'What if the service does not work for me?', a: 'When a technical problem stops you watching and we cannot solve it within 5 days of purchase, you may ask for a refund. The [refund policy](/refund-policy/) sets out the conditions.' },
    ],
  },
  {
    id: 'help',
    title: 'Playback problems',
    items: [
      { q: 'How fast must my internet be?', a: 'Plan for roughly 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A network cable is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) goes through the checks one by one.' },
      { q: 'A single channel refuses to play. What should I do?', a: 'Try two other channels to rule out your connection, restart the app, then [tell us the channel name](/contact/). More ideas are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'Any time of day or night. A real person answers WhatsApp messages about setup, playback and your account around the clock.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[3],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[3].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Does the trial really cost nothing?', a: 'Correct. There is no fee and no card request. You pay only if you later choose a [plan](/pricing/).' },
  { q: 'What do I get during the trial?', a: 'Test access to the same line-up paying customers have, so you can try live channels, the TV guide and 4K playback on your own TV and connection.' },
  { q: 'How many days does it run?', a: 'The team states the exact length in the WhatsApp chat when it sends your access. It is long enough to test your favourite channels and your broadband.' },
  { q: 'What should I test?', a: 'Open the channels you follow most, start a 4K title, look at the TV guide and use the app on the device you will actually watch on. If playback stutters, the [buffering guide](/blog/fix-iptv-buffering/) can help.' },
  { q: 'How do I request it?', a: 'Fill in the short form on this page. It opens WhatsApp with your answers already typed, and all you do is press send.' },
];

export const resellerFaq = [
  { q: 'How much is one credit?', a: 'One credit pays for one month of one client connection. A 12-month, one-screen line takes 12 credits; a 3-month, two-screen line takes 6.' },
  { q: 'Who decides the selling price?', a: 'You do, to fit your own market. The [profit calculator](/reseller/#calculator) gives a quick idea of your margin.' },
  { q: 'How do I get my panel?', a: 'Pick a credit package and send the request on WhatsApp. Once payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I look at the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows you how lines are created and renewed.' },
  { q: 'Who helps my customers?', a: 'You are their first contact. NaxaTV supports you, the reseller, on WhatsApp around the clock, and your customers can read the public [setup guides](/installation/).' },
];
