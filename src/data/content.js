/** Marketing blocks. Every claim in this file must stay true for NaxaTV. */
import SIZE from './screen-sizes.json'; // pixel size of each processed screenshot (scripts/prepare-images.mjs)

const LOGIN = '/support/getting-started/#login-types';

/** Line-up sections (homepage + /channels/). Only the confirmed totals are published, never per-section counts. */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & TV networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'International' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, week after week', text: 'League fixtures, continental cup nights and international tournaments, with kick-off times visible in the guide before the whistle.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'American leagues', text: 'NFL, NBA, MLB and NHL on the national sports networks, plus extra single-game feeds that show up around match days.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing and fight nights', text: 'Grand Prix weekends, boxing and MMA events are filed in their own groups, so Saturday night does not mean a long search.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A film library of 200,000+ titles', text: 'Recent releases and old favourites, each with a poster, a score and a short synopsis ahead of the play button.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Box sets in order', text: 'Series are split into seasons and episodes, so you can start at episode one or continue exactly where you stopped.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A shelf kept for 4K', text: 'Ultra HD channels and titles are gathered together, with Full HD versions close by for slower lines and older sets.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News from morning to midnight', text: 'National and international bulletins all day, with live coverage the moment a big story develops.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Big networks and their regional stations, sorted by city, each row showing the show on now and the one after.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, music and food', text: 'Nature, travel, cooking, reality and music channels for evenings when there is no match to follow.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Channels for children', text: 'Cartoon and kids’ channels sit in a separate group, and most player apps let you hide it from the grown-up lists.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for the whole sofa', text: 'Animated features and all-ages movies in the on-demand library, ready for a rainy Sunday afternoon.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'TV from other countries', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy when a household speaks more than one language.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Pick 1, 2 or 3 screens and a 3, 6 or 12-month length on the [pricing page](/pricing/), or request a [free trial](/free-trial/) first.', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Message us on WhatsApp', text: `The order form prepares the message for you. Once payment is arranged, your [Xtream, M3U or MAG login](${LOGIN}) arrives in the same chat.`, href: '/order/', cta: 'Go to the order form' },
  { n: 3, title: 'Log in and press play', text: 'Open the [guide for your device](/installation/), type in the login and the channel list fills up. Stuck anywhere? A person replies on WhatsApp.', href: '/installation/', cta: 'Pick your device guide' },
];

/** Genuine customer reviews only. Leave empty until real, consented reviews exist. */
export const reviews = [];

export const screenFilters = [
  { id: 'all', label: 'Every capture' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'News & networks' },
  { id: 'vod', label: 'Movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures (app title bar cropped, upscaled to 1920px). Captions describe only what is visible. */
export const screens = [
  { id: 'college-football', cat: 'sport', tag: 'American football', image: S('nx-college-football'), title: 'College football on the live preview', text: 'A game in progress at the top of the player, with US sports channels and their current shows listed underneath.' },
  { id: 'series-wall', cat: 'vod', tag: 'Series', image: S('nx-series-wall'), title: 'Series covers grouped by service', text: 'Rows of series artwork with year and score, filed under folders for each streaming service on the left edge.' },
  { id: 'nba-package', cat: 'sport', tag: 'Basketball', image: S('nx-nba-package'), title: 'Basketball with a feed per game', text: 'A group where every NBA fixture gets its own numbered channel, here with a final-score screen in the preview.' },
  { id: 'uefa-replay', cat: 'sport', tag: 'Football', image: S('nx-uefa-replay'), title: 'Cup football replays', text: 'A replay running in the preview window while the replay channels for the competition fill the middle column.' },
  { id: 'anime-shelf', cat: 'vod', tag: 'Anime', image: S('nx-anime-shelf'), title: 'The anime shelf on demand', text: 'A grid of anime covers inside an animation folder, with the other on-demand categories listed next to it.' },
  { id: 'mlb-package', cat: 'sport', tag: 'Baseball', image: S('nx-mlb-package'), title: 'Baseball, one channel per game', text: 'An MLB group where a pitcher is caught mid-throw in the preview and each game is a separate line in the list.' },
  { id: 'sports-vip', cat: 'live', tag: 'Sports TV', image: S('nx-sports-vip'), title: 'A studio panel on a sports network', text: 'A presenter on a premium sports channel, with the numbered channels of the same group stacked at the side.' },
  { id: 'disney-shelf', cat: 'vod', tag: 'Family series', image: S('nx-disney-shelf'), title: 'Family and teen series by provider', text: 'A page of bright family series covers, each carrying its release year and rating.' },
  { id: 'news-aerial', cat: 'live', tag: 'News', image: S('nx-news-aerial'), title: 'A live news bulletin', text: 'A news broadcast with a headline ticker along the bottom and a column of news channels to its left.' },
  { id: 'champions-replay', cat: 'sport', tag: 'Football', image: S('nx-champions-replay'), title: 'Champions League replay feeds', text: 'A match replay open in the player, with numbered replay channels for the tournament listed beside it.' },
  { id: 'f1-interview', cat: 'live', tag: 'Motorsport', image: S('nx-f1-interview'), title: 'Formula 1 coverage group', text: 'A paddock interview on a racing channel, with motorsport channels and their programme lines on the left.' },
  { id: 'hbo-originals', cat: 'vod', tag: 'Drama', image: S('nx-hbo-originals'), title: 'A period drama from a premium group', text: 'A costume drama playing in the built-in player, next to a long column of premium network channels.' },
  { id: 'nhl-night', cat: 'sport', tag: 'Ice hockey', image: S('nx-nhl-night'), title: 'Hockey with the programme timeline', text: 'An NHL game in the large preview, with the schedule timeline running along the foot of the player.' },
];

/** Headline figures (confirmed facts only; see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture options' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1–3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA · CA · EU', label: 'where we serve' },
];

export const features = [
  { icon: 'spark', title: '4K where the source has it', text: 'A large share of channels and titles come in 4K Ultra HD, the rest in Full HD. The picture you get also depends on your TV and [your internet line](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A TV guide inside the app', text: 'Supported players show what is on now and next through the [EPG](/support/troubleshooting/#empty-guide), so nobody flips through channels hunting for the game.' },
  { icon: 'devices', title: 'Nothing extra to buy', text: 'Install a player on a [device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or computer.' },
  { icon: 'doc', title: 'Xtream, M3U or MAG login', text: `Use the login type your app prefers. The [login types answer](${LOGIN}) explains the three options in everyday language.` },
  { icon: 'grid', title: 'Groups that make sense', text: 'Sport, news, movies, kids and world TV are sorted by type and country, which keeps the [channel line-up](/channels/) easy to browse.' },
  { icon: 'screens', title: 'Up to three streams at once', text: 'Decide how many screens play together. The app can be installed on more devices; your [plan](/pricing/) only caps simultaneous viewing.' },
  { icon: 'chat', title: 'A human on the other end', text: 'Write to the [support team](/support/) on WhatsApp whenever you need to. Someone looks at your setup and answers with a fix, not a canned reply.' },
  { icon: 'gift', title: 'Try it before you pay', text: 'Request a [free trial](/free-trial/) and check the picture on your own TV and broadband before spending a cent.' },
];

/** Short reassurances shown next to the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial available', text: 'Ask for a [free trial](/free-trial/) and see NaxaTV on your own screen before ordering.' },
  { icon: 'plans', title: 'One clear price', text: '[Every plan card](/pricing/) lists the length, screens and full price. No contract, no add-ons later.' },
  { icon: 'shield', title: 'Refund window of 5 days', text: 'When a technical problem blocks playback and support cannot solve it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Designed for viewers in the USA, Canada and Europe, with channels gathered from around the globe.' },
];
