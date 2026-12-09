import Image from "next/image";
import { ConversationIndex } from "@/components/ConversationIndex";

export function OwnersCircleHome() {
  return (
    <>
      <header>
        <div className="bar">
          <a className="brand" href="#top">
            <Image src="/logo.jpg" alt="Owner's Circle crest" width={44} height={44} priority />
            <b>Owner&apos;s Circle</b>
          </a>
          <nav aria-label="Main">
            <a href="#episodes">Episodes</a>
            <a href="#follow">Clips</a>
            <a href="#guest">Be a guest</a>
            <a href="#about">About</a>
          </nav>
          <a
            className="btn gold"
            href="https://www.youtube.com/@ownerscircletalk?sub_confirmation=1"
          >
            Subscribe
          </a>
        </div>
      </header>

      <section className="band hero" id="top">
        <div className="slats" aria-hidden="true" />
        <span className="kicker">
          <i />
          Season 01 now streaming
        </span>
        <h1>
          Behind every business is <em>a real story.</em>
        </h1>
        <p className="lede">
          Long-form conversations with owners, entrepreneurs and creatives.
          Where they came from, how they built it, and what they want people
          to remember.
        </p>
        <div className="ctas">
          <a className="btn gold" href="https://www.youtube.com/watch?v=c0nzVO9jPK8">
            Watch the latest episode
          </a>
          <a className="btn ghost" href="#episodes">
            All episodes
          </a>
        </div>
        <div className="stage">
          <a
            className="player"
            href="https://www.youtube.com/watch?v=c0nzVO9jPK8"
            aria-label="Watch Episode 4 with Eclectic on YouTube"
          >
            <Image
              src="https://i.ytimg.com/vi/c0nzVO9jPK8/maxresdefault.jpg"
              alt="Nita and Skye of Eclectic in the Owner's Circle studio"
              fill
              priority
              sizes="(max-width: 1080px) 100vw, 1080px"
            />
            <span className="play" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M5 3l16 9-16 9z" fill="#2a1a08" />
              </svg>
            </span>
            <span className="cap">
              <span>
                <small>Latest · Ep. 04 with Eclectic</small>
                <strong>Your Network Can Change Everything</strong>
              </span>
              <span>1 hr 28 min · YouTube</span>
            </span>
          </a>
        </div>
      </section>

      <section className="band after-hero" id="episodes">
        <div className="wrap">
          <ConversationIndex />
        </div>
      </section>

      <section className="band format">
        <div className="closer">
          <small>The question every guest gets</small>
          <blockquote>
            &quot;What do you want people to remember about what you built?&quot;
          </blockquote>
          <p>Same closer, every episode.</p>
        </div>
      </section>

      <section className="band" id="follow">
        <div className="wrap">
          <div className="head">
            <div>
              <h2>Catch the clips</h2>
              <p className="lede">
                The best moments from every episode, cut for your feed.
              </p>
            </div>
          </div>
          <div className="plats">
            <a className="plat yt" href="https://www.youtube.com/@ownerscircletalk">
              <svg viewBox="0 0 40 40" aria-hidden="true">
                <rect x="2" y="8" width="36" height="24" rx="7" fill="none" stroke="#c9a24d" strokeWidth="2.5" />
                <path d="M17 14l9 6-9 6z" fill="#c9a24d" />
              </svg>
              <h3>YouTube</h3>
              <span>Full episodes and Shorts</span>
              <b>@ownerscircletalk →</b>
            </a>
            <a className="plat tt" href="https://www.tiktok.com/@owners.circle">
              <svg viewBox="0 0 40 40" aria-hidden="true">
                <path d="M23 6v19a6 6 0 1 1-6-6" fill="none" stroke="#c9a24d" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M23 6c1 5 4 8 9 8" fill="none" stroke="#c9a24d" strokeWidth="2.8" strokeLinecap="round" />
              </svg>
              <h3>TikTok</h3>
              <span>Clips from every episode</span>
              <b>@owners.circle →</b>
            </a>
            <a className="plat ig" href="https://www.instagram.com/0wnerscircle">
              <svg viewBox="0 0 40 40" aria-hidden="true">
                <rect x="6" y="6" width="28" height="28" rx="8" fill="none" stroke="#fff3d6" strokeWidth="2.5" />
                <circle cx="20" cy="20" r="6.5" fill="none" stroke="#fff3d6" strokeWidth="2.5" />
                <circle cx="28" cy="12" r="1.8" fill="#fff3d6" />
              </svg>
              <h3>Instagram</h3>
              <span>Reels, guest drops, behind the scenes</span>
              <b>@0wnerscircle →</b>
            </a>
          </div>
        </div>
      </section>

      <section className="band" id="guest" style={{ paddingTop: 0 }}>
        <div className="wrap join">
          <div className="panel">
            <h3>Pull up a chair</h3>
            <p>
              We&apos;re booking owners, operators and creatives with a story
              worth telling. Running something real? Know someone who is?
            </p>
            <ul>
              <li>Founders and small business owners</li>
              <li>Creatives building their own lane</li>
              <li>Community builders and operators</li>
            </ul>
            <a className="btn solid" href="https://ig.me/m/0wnerscircle">
              Pitch a guest on Instagram
            </a>
          </div>
          <div className="panel dark">
            <h3>Partner with the show</h3>
            <p>
              Put your brand in front of people who build. Episode sponsorships,
              integrated segments and clip campaigns across YouTube, TikTok and
              Instagram.
            </p>
            <a className="btn gold" href="https://ig.me/m/0wnerscircle">
              Start the conversation
            </a>
          </div>
        </div>
      </section>

      <section
        className="band"
        id="about"
        style={{ background: "var(--card)", borderTop: "1px solid var(--line)" }}
      >
        <div className="wrap about">
          <h2>A seat at the table for people who build.</h2>
          <p>
            Owner&apos;s Circle sits down with the people doing the work:
            business owners, entrepreneurs and creatives. Every conversation is
            long-form, unrushed and honest about what it actually takes.
          </p>
          <div className="ctas">
            <a
              className="btn solid"
              href="https://www.youtube.com/@ownerscircletalk?sub_confirmation=1"
            >
              Subscribe on YouTube
            </a>
          </div>
        </div>
      </section>

      <footer className="band" style={{ paddingBlock: 36 }}>
        <div className="wrap foot">
          <a className="brand" href="#top">
            <Image src="/logo.jpg" alt="" width={44} height={44} />
            <b>Owner&apos;s Circle</b>
          </a>
          <nav aria-label="Footer">
            <a href="#episodes">Episodes</a>
            <a href="https://www.youtube.com/@ownerscircletalk">YouTube</a>
            <a href="https://www.tiktok.com/@owners.circle">TikTok</a>
            <a href="https://www.instagram.com/0wnerscircle">Instagram</a>
          </nav>
          <span>© 2026 Owner&apos;s Circle · ownerscircle.club</span>
        </div>
      </footer>
    </>
  );
}
