import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'NaxaTV Features: 4K Streams, EPG Guide & Multi-Screen Plans';
const description =
  'NaxaTV features at a glance: 50,000+ channels and 200,000+ VOD in 4K, an EPG guide, Xtream, M3U or MAG logins, up to 3 screens and 24/7 WhatsApp help.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV that is quick to browse',
    text: 'Channels are filed under genre or country, each with its name and the programme airing now. Jump between sport, news and entertainment with the remote and keep your favourites on top.',
    points: ['50,000+ live channels', 'Now and next shown for every channel', 'Favourites and recent channels in most apps'],
    image: '/images/player/nx-uefa-replay.webp',
    alt: 'NaxaTV player showing a European football replay with the list of replay channels next to it',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD titles when live TV is not enough',
    text: 'Movies and series live in their own sections with covers and ratings. Episodes are grouped by season, and most players restart at the minute where you stopped.',
    points: ['Movies and complete series', 'Posters, scores and short summaries', 'Resume where you left off in most apps'],
    image: '/images/player/nx-series-wall.webp',
    alt: 'NaxaTV player displaying rows of series covers from the on-demand library',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One login for the TV, laptop and phone',
    text: 'Install the player on every device at home. The plan decides how many play together, so a match, a drama and a cartoon can run side by side.',
    points: ['1, 2 or 3 simultaneous screens', 'Smart TVs, sticks, MAG boxes, phones and computers', 'A dedicated setup guide for each device'],
    image: '/images/player/nx-sports-vip.webp',
    alt: 'NaxaTV player on a sports studio programme inside a premium channel group',
    w: 1920,
    h: 946,
    raw: true,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="Everything inside a NaxaTV subscription"
        lead="One NaxaTV subscription combines live channels, a 200,000+ title VOD library, a TV guide and three login options. This page describes what each part means in daily use, so you know what you are buying before you open the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="At a glance" title="Eight features that come with every plan" id="all-features-title">
            All of them are part of every [plan](/pricing/), whatever the length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? '' : ' split--reverse'}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--soft">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways to log in" id="login-title">
            We send the login that fits your device. The [login types answer](/support/getting-started/#login-types) describes each of them.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It loads channel groups, the TV guide and the on-demand library together, so most current players favour it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>One web link that nearly every player can open, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Built for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where it goes.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Test every feature on your own TV"
        text="Request a [free trial](/free-trial/), or jump straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a trial"
      />
    </>
  );
}
