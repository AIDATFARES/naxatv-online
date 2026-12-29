import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterStrip from '@/components/PosterStrip';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const monthlyAll = activeDurations()
  .map((d) => ({ d, p: getPrice(1, d.id).price }))
  .filter((x) => x.p != null)
  .map((x) => x.p / x.d.months);
const lowestMonthlyNum = monthlyAll.length ? Math.min(...monthlyAll) : null;
const title = lowestMonthlyNum
  ? `NaxaTV IPTV – 4K Sport, Movies & Live TV from ${formatMoney(lowestMonthlyNum)}/mo`
  : 'NaxaTV IPTV – 4K Sport, Movies & Live TV Subscription';
const description =
  'NaxaTV: pick a plan, press play. The best IPTV subscription for sport and movie fans, with 50,000+ live channels, 200,000+ VOD in 4K and a free trial.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const lowestMonthly = lowestMonthlyNum != null ? formatMoney(lowestMonthlyNum) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: copy on the left, family photo on the right fading into the page colour */}
      <section className="nx-hero" aria-labelledby="hero-title">
        <div className="nx-hero__media" aria-hidden="false">
          <Image
            className="nx-hero__bg"
            src="/images/sections/nx-hero-family.webp"
            alt="A smiling boy and his father on the sofa with a foam finger and a football, cheering a match at home on NaxaTV"
            fill
            sizes="(max-width: 899px) 100vw, 60vw"
            priority
            unoptimized
          />
          <div className="nx-hero__tint" aria-hidden="true" />
        </div>
        <div className="container nx-hero__inner">
          <div className="nx-hero__copy">
            <p className="nx-hero__pill">{homeFrom ? `Plans from ${homeFrom} for 3 months` : 'The official NaxaTV website'}</p>
            <h1 id="hero-title">Every match, movie and series night in one NaxaTV subscription</h1>
            <p className="lead">
              NaxaTV brings <Link href="/channels/">50,000+ live channels</Link> and a 200,000+ title on-demand library to the screens you already have. Streams run in up to 4K, and any <Link href="/devices/">TV, stick, phone or computer</Link> works once you follow its <Link href="/installation/">setup guide</Link>.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                View the plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Try it free
                </WhatsAppButton>
              )}
            </div>
            <ul className="nx-hero__points">
              <li><Icon name="spark" /> 4K and Full HD</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> 24/7 WhatsApp help</li>
              {lowestMonthly && <li><Icon name="plans" /> From {lowestMonthly} a month</li>}
            </ul>
          </div>
        </div>
      </section>

      {/* Fact board: confirmed facts only */}
      <section className="specs" aria-label="NaxaTV at a glance">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* Plans */}
      <section className="section section--alt" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="IPTV subscription plans" title="Choose how long, then how many screens" id="plans-title" center>
            Each NaxaTV plan includes the full [channel line-up](/channels/), the movie and series library, 4K and Full HD, the TV guide and [support at any hour](/support/). A longer plan means a lower price per month.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="From order to first channel in three moves" id="how-title" center>
            No engineer, no satellite dish and no rented box. A [compatible device](/devices/) and your home internet are all it takes.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Posters + categories */}
      <section className="section section--alt" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What you can watch" title="Live channels and on-demand shelves, neatly sorted" id="cats-title">
            Sport, movies, news, children’s shows and international TV each have their own group, so tonight’s game or the next episode is only a few taps away.
          </SectionHead>
          <PosterStrip />
          <CategoryExplorer />
        </div>
      </section>

      {/* Player screenshot strip */}
      <section className="section" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="The player up close" title="See the app before you subscribe" id="gallery-title">
            Real captures from a player app showing live sport, news, series and movie shelves, all available with one [NaxaTV plan](/pricing/). The [channels page](/channels/) explains how the groups are laid out. Tap a capture to enlarge it.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Picture this on your own TV</p>
              <p>Browse the <Link href="/pricing/">plans</Link>, check your <Link href="/devices/">device</Link> or ask whether a favourite channel is in the line-up.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">Plans and prices <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Screens in the home */}
      <section className="section section--alt" aria-labelledby="home-title">
        <div className="container">
          <div className="build-intro">
            <div>
              <span className="eyebrow">One login, every room</span>
              <h2 id="home-title">Pick the number of screens your home really uses</h2>
              <p className="lead">
                With two or three screens, a football match can run in the lounge, a series upstairs and a cartoon on a tablet at the same moment, all on one NaxaTV login.
              </p>
              <ul className="check-list">
                <li><Icon name="check" /> <span>Two screens cost 10% less than two separate one-screen plans</span></li>
                <li><Icon name="check" /> <span>Put the player on as many devices as you like; the plan only limits simultaneous streams</span></li>
                <li><Icon name="check" /> <span>Not sure about the length? Read the <Link href="/blog/choose-iptv-plan/">plan length guide</Link></span></li>
              </ul>
            </div>
            <div className="media-frame media-frame--soft">
              <Image
                src="/images/sections/nx-remote-wall.webp"
                alt="A hand pointing a remote at a wall of TV channel tiles, illustrating the NaxaTV channel range"
                width={1400}
                height={952}
                sizes="(max-width: 900px) 100vw, 540px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Devices */}
      <section className="section" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Works on the screens already in your home" id="devices-title">
            NaxaTV runs on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers, and each has a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">Every device <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Build an IPTV business on NaxaTV credits</h2>
              <p className="lead">
                Buy credits in bulk, create customer lines in your own panel and set your own retail price. One credit covers one month of one connection, and packs begin at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Your own panel</strong> to add, renew and follow lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A margin calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A direct WhatsApp line</strong> to the NaxaTV team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Answers before you decide" id="faq-title">
              The questions we hear most, answered briefly. The [full FAQ](/faq/) and the [help centre](/support/) go further.
            </SectionHead>
            <div className="faq-foot">
              <p>Another question?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Write to the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two in-depth IPTV guides" id="blog-title">
            Long, hands-on reads from the NaxaTV team. Find them on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to watch with NaxaTV?"
        text="Pick a plan today, or [request a free trial](/free-trial/) and check the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'See NaxaTV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Free trial on WhatsApp"
      />
    </>
  );
}
