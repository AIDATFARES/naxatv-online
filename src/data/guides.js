import { devices } from './devices';

/**
 * Setup guides, one per supported device. Steps stay player-neutral: the NaxaTV
 * team tells each customer which login type applies (Xtream Codes, M3U or MAG
 * portal) and which player currently behaves best on their hardware.
 */

const LOGIN = '/support/getting-started/#login-types';
const BUFFER = '/blog/fix-iptv-buffering/';

const loginStep = {
  title: 'Type in your NaxaTV login',
  body: `Use the [login type](${LOGIN}) from our WhatsApp message: Xtream Codes (server address, username, password) or an M3U link. Fill the fields slowly. Logins are case-sensitive, and a stray space after the password is the most common reason a sign-in is refused.`,
};

const firstLoadStep = {
  title: 'Let the list load, then star your favourites',
  body: 'The first sign-in downloads the channel list and the TV guide, which can take a minute or two. Once it settles, open a group, play a channel and mark the ones you watch most so they rise to the top.',
};

const sharedRequirements = [
  'An active NaxaTV plan or trial and the login sent to you on WhatsApp',
  'A steady internet line (on a TV, a network cable beats Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The player refuses my login',
    a: 'Type the details by hand rather than pasting them. Look out for capital letters, a zero that is really the letter O, and a server address that must begin with http:// and carry its port. Still failing? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze or buffer',
    a: `Restart the device and the router, use a cable where you can and pause large downloads on the network. Make sure you stay inside the screens of [your plan](/pricing/). The [buffering guide](${BUFFER}) lists each check in order.`,
  },
  {
    q: 'The TV guide shows nothing',
    a: 'Guide data may need a few minutes after the first sign-in. If it is still empty, use Refresh EPG or Update guide in the player settings. The [empty guide fix](/support/troubleshooting/#empty-guide) gives the full steps.',
  },
];

const deviceGuides = {
  firestick: {
    intro: `A Fire TV Stick turns almost any HDMI television into a NaxaTV screen. Install one player from the Amazon Appstore, enter your [login](${LOGIN}) once, and the channels are ready every time the TV wakes up.`,
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV television signed in to an Amazon account'],
    steps: [
      { title: 'Go to Find, then Search', body: 'From the Fire TV home screen open Find and choose Search. Alternatively hold the microphone button on the remote and say the name of the player we recommended.' },
      { title: 'Download the player', body: 'On the app page press Get or Download and wait until the button turns into Open. Unsure which player to choose? [Ask us](/contact/) before you install anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player stutters or quits', a: 'Go to Settings, Applications, Manage Installed Applications, select the player, then Clear cache and Force stop. Restart the stick from Settings, My Fire TV. A nearly full stick is the usual culprit, so delete apps you never open.' },
    ],
  },
  'android-tv': {
    intro: 'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield all get their players from Google Play. After sign-in, NaxaTV behaves like any built-in channel app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Open Google Play', body: 'On Google TV go to the Apps tab and pick Search for apps. On older Android TV models, start the Play Store from the app row.' },
      { title: 'Install the player', body: 'Search for the player we named, or the one on the [getting started page](/support/getting-started/), then press Install and Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app sticks on its splash screen', a: 'Open Settings, Apps, select the player and clear its cache and data. Restart through Settings, System, Restart, then sign in once more.' },
    ],
  },
  'samsung-tv': {
    intro: 'Samsung Smart TVs run Tizen and offer a store with several IPTV players. Some accept your NaxaTV login on the TV itself, others display a device code that you activate on the player website. [LG owners](/installation/lg-tv/) take a very similar route.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Find Apps in Smart Hub', body: 'Press Home on the remote, choose Apps and use the magnifier to search for the player we named.' },
      { title: 'Install and start it', body: 'Select Install, then Open. If the app shows a device ID or MAC address instead of a login form, note it down for the next step.' },
      { title: 'Activate the TV or log in', body: 'For apps with a device code, visit the player website on a phone or computer, enter the code and add your NaxaTV M3U link or Xtream details there. Other apps take the login straight on the TV. You may also send the code to the [team](/contact/) and we will check it together.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is missing from the store', a: 'Store catalogues differ by country and model year. Ask us for an alternative that runs on your set, or plug a [Firestick](/installation/firestick/) into a spare HDMI port as a quick fix.' },
    ],
  },
  'lg-tv': {
    intro: 'LG televisions use webOS and the LG Content Store. Install a player there and NaxaTV plays on the set without an extra box. The steps resemble those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Launch the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store. On some models it is simply labelled Apps.' },
      { title: 'Install the player', body: 'Search for the player we suggested, select Install and open it from the home bar when it is done.' },
      { title: 'Register the TV or log in', body: 'If the app displays a MAC address or device key, register it on the player website with your NaxaTV playlist. If not, just type your login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Fast sport looks jerky', a: `Switch off TruMotion (motion smoothing) in the picture settings and use a network cable if possible. The [buffering guide](${BUFFER}) explains why a wired link is steadier.` },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, NaxaTV runs in an App Store player operated with the Siri Remote, one of the neatest living-room setups around. Other devices have their own pages among the [setup guides](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K running a current tvOS'],
    steps: [
      { title: 'Launch the App Store', body: 'From the home screen open the App Store and choose Search.' },
      { title: 'Download the player', body: 'Search for the player we named, select Get and open it when the download ends.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and pick Restart, or go to Settings, System, Restart. If that does not help, remove and reinstall the app, and [let us know](/contact/) if it comes back.' },
    ],
  },
  mag: {
    intro: `A MAG box needs no apps. It loads NaxaTV from a portal that recognises the box by its MAC address. We link the box to your plan and send you a [portal address](${LOGIN}) for its settings.`,
    requirements: ['A MAG box connected to the TV and the internet', 'The MAC address printed on the underside of the box (it usually starts with 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Copy the MAC address from the label and send it to NaxaTV [on WhatsApp](/contact/). We attach it to your plan and answer with a portal URL.' },
      { title: 'Open the portal settings', body: 'On the box choose Settings, System settings, Servers, Portals.' },
      { title: 'Enter the portal', body: 'Name Portal 1 NaxaTV, type the portal URL exactly as we sent it and confirm with OK.' },
      { title: 'Restart the box', body: 'Select Restart portal, or unplug the box for ten seconds. The NaxaTV channel list loads while it starts up.' },
    ],
    troubleshooting: [
      { q: 'Start-up ends with an authentication error', a: `Compare the MAC address you sent with the label one character at a time, check the portal URL for typos and restart. The [login types answer](${LOGIN}) explains portals.` },
    ],
  },
  iphone: {
    intro: 'With an App Store player, NaxaTV goes wherever your iPhone or iPad goes: the kitchen, the garden or a hotel abroad. At home it pairs well with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS'],
    steps: [
      { title: 'Get a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon inside the app, or open Control Center and pick Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: `Open Settings, Mobile Data (Cellular) and allow the player to use data. Live TV uses plenty of it, and the [buffering guide](${BUFFER}) shows ways to cut usage.` },
    ],
  },
  android: {
    intro: `Google Play carries many IPTV players for Android phones and tablets, so NaxaTV can follow you anywhere you have a [steady connection](${BUFFER}).`,
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Get a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel is playing and choose your television.' },
    ],
    troubleshooting: [
      { q: 'Playback ends when the screen goes dark', a: 'Open Settings, Apps, your player, Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC, use an IPTV player from the Microsoft Store or open your playlist in a media player such as VLC. The [Mac guide](/installation/mac/) is nearly the same.',
    requirements: ['A PC running Windows 10 or 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official site.' },
      { title: 'Open the playlist', body: `In an IPTV player, sign in as described in the next step. In VLC choose Media, Open Network Stream, paste your [M3U link](${LOGIN}) and press Play.` },
      loginStep,
      { title: 'Browse the line-up', body: 'In VLC press Ctrl + L to list every channel. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays only a single channel', a: 'Open View, Playlist (Ctrl + L) to see every channel and move between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch NaxaTV in a native Mac App Store player or load the playlist in VLC, exactly as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac running a recent macOS'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official site.' },
      { title: 'Open the playlist', body: `In an IPTV player, enter your NaxaTV login. In VLC choose File, Open Network, paste your [M3U link](${LOGIN}) and click Open.` },
      loginStep,
      { title: 'Browse the line-up', body: 'In VLC open Window, Playlist to see all channels. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need approval in System Settings, Privacy and Security. Download only from the App Store or the developer site, and [ask us](/contact/) if you doubt a source.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player works best on ${d.short}?`,
          a: 'Players come and go, so the [NaxaTV team](/contact/) will name one that works well on your exact model right now. Just ask on WhatsApp.',
        },
        {
          q: `Is one plan enough for ${d.short} and my other devices?`,
          a: 'Yes. Put the player on every device you own. Only the number of simultaneous streams is capped, by the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
