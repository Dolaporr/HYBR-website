import Link from "next/link";
import { figmaAssets } from "@/content/site";
import { Footer, Header } from "../../_components/marketing";
import { TeamTierBrowser } from "./TeamTierBrowser";
import styles from "./page.module.css";
import { pageMeta } from "@/lib/pageMeta";

export const metadata = pageMeta("Our Team", "The people powering HYBR: innovators, operators and advisors obsessed with building what's next.", "/who-we-are/our-team");

const contentLinks = [
  { label: "Our Network", href: "#network" },
  { label: "Meet The Team", href: "#team" },
  { label: "More About Us", href: "#more-about-us" },
];

const networkTiers = [
  {
    label: "Core",
    text: "Responsible for the operation and function of the business across strategy, operations, commercial, finance, and communications.",
  },
  {
    label: "Associates",
    text: "Subject matter authorities and/ or niche experts with distinctive highly specialised skills sets. Supplement the Core team with in-depth proficiencies.",
  },
  {
    label: "Affiliates",
    text: "Networked organisations and / or individuals offer a broad range of services that complement the Core team.",
  },
  {
    label: "Advisors",
    text: "World authorities and renowned experts in their fields who provide the critique necessary for improvement and progression.",
  },
];

type TeamTier = (typeof networkTiers)[number]["label"];

type TeamMember = {
  name: string;
  role?: string;
  linkedinUrl: string;
  portrait?: string;
  tier: TeamTier;
  /** Shown when the card is hovered (Figma "Employee info card", Hover): a short bio and specialty tags.
   *  Waiting on the team's copy (Ntukwasi, 10 Dec); the card shows them as soon as they are filled in. */
  bio?: string;
  tags?: string[];
};

const teamMembers: TeamMember[] = [
  {
    name: "Carlman Moyo",
    role: "Chairman",
    linkedinUrl: "https://www.linkedin.com/in/carlmanmoyo/",
    portrait: "/team/framed/carlman-moyo.jpg",
    tier: "Core",
  },
  {
    name: "Charles Ojei",
    role: "Founder",
    linkedinUrl: "https://www.linkedin.com/in/charlesojei/",
    portrait: "/team/framed/charles-ojei.jpg",
    tier: "Core",
  },
  {
    name: "Adeyinka Aderombi",
    role: "Partner",
    linkedinUrl: "https://www.linkedin.com/in/adeyinkaaderombi/",
    portrait: "/team/framed/adeyinka-aderombi.jpg",
    tier: "Core",
  },
  {
    name: "Ameh Idoko",
    role: "Venture Partner",
    linkedinUrl: "https://www.linkedin.com/in/ameh-idoko-3090b347/",
    portrait: "/team/framed/ameh-idoko.jpg",
    tier: "Core",
  },
  {
    name: "Mbayilan Aondo-Akaa",
    role: "Senior Fellow",
    linkedinUrl: "https://www.linkedin.com/in/mbayilan-aondo-akaa-62988113/",
    portrait: "/team/framed/mbayilan-aondo-akaa.jpg",
    tier: "Core",
  },
  {
    name: "Stephen Ojonugwa",
    role: "Project Delivery",
    linkedinUrl: "https://www.linkedin.com/in/ojonugwa-stephen-agipm-cpm-550a7849/",
    portrait: "/team/framed/stephen-ojonugwa.jpg",
    tier: "Core",
  },
  {
    name: "Tina Nyamache",
    role: "Partnerships Consultant",
    linkedinUrl: "https://www.linkedin.com/in/tinanyamache/",
    portrait: "/team/framed/tina-nyamache.jpg",
    tier: "Core",
  },
  {
    name: "Francis Enakele",
    role: "Corporate Finance Consultant",
    linkedinUrl: "https://www.linkedin.com/in/francis-enakele-msc-mba-b9074529/",
    portrait: "/team/framed/francis-enakele.jpg",
    tier: "Core",
  },
  {
    name: "Ntukwasi Agu",
    role: "Experience Designer",
    linkedinUrl: "https://www.linkedin.com/in/ntukwasi-agu/",
    portrait: "/team/framed/ntukwasi-agu.jpg",
    tier: "Core",
  },
  {
    name: "Oluwatobi Agbana",
    role: "Marketing-to-Sales AI Engineer",
    linkedinUrl: "https://www.linkedin.com/in/tobi-a-a97067230/",
    portrait: "/team/framed/oluwatobi-agbana.jpg",
    tier: "Core",
  },
  {
    name: "Tiambi Simms",
    role: "Venture Builder | CEO, Shefarms",
    linkedinUrl: "https://www.linkedin.com/in/tiambirsimms/",
    portrait: "/team/framed/tiambi-simms.jpg",
    tier: "Associates",
  },
  {
    name: "Tania Sime Kouamou",
    role: "Operations Expert | CEO, KoheLabs",
    linkedinUrl: "https://www.linkedin.com/in/tania-sime/",
    portrait: "/team/framed/tania-sime-kouamou.jpg",
    tier: "Associates",
  },
  {
    name: "Siphesihle Kala",
    role: "Strategy | Ex-McKinsey",
    linkedinUrl: "https://www.linkedin.com/in/siphekala/",
    portrait: "/team/framed/siphesihle-kala.jpg",
    tier: "Associates",
  },
  {
    name: "Emmanuel Oluwatosin",
    role: "AI Product Management | Ex-Microsoft",
    linkedinUrl: "https://www.linkedin.com/in/emmanuel-oluwatosin/details/experience/",
    portrait: "/team/framed/emmanuel-oluwatosin.jpg",
    tier: "Associates",
  },
  {
    name: "Olawale Jagunmolu",
    role: "Route-to-Market Expert",
    linkedinUrl: "https://www.linkedin.com/in/olawale-jagunmolu-61579218/",
    portrait: "/team/framed/olawale-jagunmolu.jpg",
    tier: "Associates",
  },
  {
    name: "Jeff Wallace",
    role: "President, Global Kinetics Inc",
    linkedinUrl: "https://www.linkedin.com/in/jeffwallace913/",
    portrait: "/team/framed/jeff-wallace.jpg",
    tier: "Affiliates",
  },
  {
    name: "Camille Park",
    role: "Chief Executive Officer, NABU",
    linkedinUrl: "https://www.linkedin.com/in/camille-park-04468762/",
    portrait: "/team/framed/camille-park.jpg",
    tier: "Affiliates",
  },
  {
    name: "Kal Deutsch",
    role: "Adjunct Professor, UC Berkeley",
    linkedinUrl: "https://www.linkedin.com/in/kaldeutsch/",
    portrait: "/team/framed/kal-deutsch.jpg",
    tier: "Affiliates",
  },
  {
    name: "Paul Kallmes",
    role: "Partner, Silicon Valley In Your Pocket",
    linkedinUrl: "https://www.linkedin.com/in/paulkallmes/",
    portrait: "/team/framed/paul-kallmes.jpg",
    tier: "Affiliates",
  },
  {
    name: "Harald Friedl",
    role: "Circular Economist",
    linkedinUrl: "https://www.linkedin.com/in/harald-friedl/",
    portrait: "/team/framed/harald-friedl.jpg",
    tier: "Affiliates",
  },
  {
    name: "Ademola Okunoga",
    role: "GROWTH EQUITY, GENERAL ATLANTIC",
    linkedinUrl: "https://www.linkedin.com/in/ademola-okuwoga-550a1675/",
    portrait: "/team/framed/ademola-okunoga.jpg",
    tier: "Advisors",
  },
  {
    name: "Samantha Yarwood",
    role: "Chief Innovation Officer, SHIFT Toronto",
    linkedinUrl: "https://www.linkedin.com/in/samanthayarwood/",
    portrait: "/team/framed/samantha-yarwood.jpg",
    tier: "Advisors",
  },
  {
    name: "Hayat Chedid",
    role: "Managing Partner, UpSpot",
    linkedinUrl: "https://www.linkedin.com/in/hayat-chedid-480abb4/",
    portrait: "/team/framed/hayat-chedid.jpg",
    tier: "Advisors",
  },
  {
    name: "Jubril Enakele",
    role: "CEO, Iron Capital",
    linkedinUrl: "https://www.linkedin.com/in/jubrilenakele/",
    portrait: "/team/framed/jubril-enakele.jpg",
    tier: "Advisors",
  },
];

function HybrMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 56 56">
      <circle cx="28" cy="43.2" r="10.28" stroke="currentColor" strokeWidth="4.54" />
      <circle cx="28" cy="35.1" r="18.33" stroke="currentColor" strokeWidth="4.54" />
      <circle cx="28" cy="27.88" r="25.54" stroke="currentColor" strokeWidth="4.54" />
    </svg>
  );
}

function ContentDrop() {
  return (
    <aside aria-label="Page contents" className={`team-content-drop ${styles.drop} ${styles.contentDrop}`}>
      <span
        aria-hidden="true"
        className={styles.dropMedia}
        style={{ backgroundImage: `url(${figmaAssets.figmaBusinessPartners})` }}
      />
      <p className={styles.dropLabel}>CONTENT</p>
      <nav className={styles.dropNav}>
        {contentLinks.map((link) => (
          <a href={link.href} key={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}

function NetworkMap() {
  return (
    <section aria-labelledby="team-network-title" className={`${styles.wrap} ${styles.network}`} id="network">
      <h2 className={styles.networkLabel} id="team-network-title">OUR NETWORK</h2>
      <div className={styles.networkCard}>
        <span aria-hidden="true" className={`${styles.ring} ${styles.ringOuter}`} />
        <span aria-hidden="true" className={`${styles.ring} ${styles.ringMiddle}`} />
        <span aria-hidden="true" className={`${styles.ring} ${styles.ringInner}`} />
        {networkTiers.map((tier) => (
          <div className={`${styles.tier} ${styles[`tier${tier.label}`]}`} key={tier.label}>
            <h3>{tier.label}</h3>
            <p>{tier.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function TeamCard({ member }: { member: TeamMember }) {
  const portraitStyle = member.portrait
    ? { backgroundImage: `url(${member.portrait})` }
    : undefined;

  return (
    <article className={styles.card} tabIndex={0}>
      <span
        aria-hidden="true"
        className={`${styles.photo}${member.portrait ? "" : ` ${styles.photoPlaceholder}`}`}
        style={portraitStyle}
      />
      <HybrMark className={styles.mark} />
      <div className={styles.cardCopy}>
        <div className={styles.nameRow}>
          <h3>{member.name}</h3>
          <a
            aria-label={`Open ${member.name}'s LinkedIn profile`}
            className={styles.linkedin}
            href={member.linkedinUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            {/* Phosphor "LinkedinLogo" (regular), the glyph in the frames */}
            <svg aria-hidden="true" fill="none" viewBox="0 0 32 32">
              <rect height="24" rx="1" stroke="currentColor" strokeWidth="2" width="24" x="4" y="4" />
              <path d="M15 14V22M11 14V22M15 17.5a3.5 3.5 0 0 1 7 0V22" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              <circle cx="11" cy="10.5" fill="currentColor" r="1.5" />
            </svg>
          </a>
        </div>
        {member.role ? <p>{member.role}</p> : null}
        {member.bio || member.tags?.length ? (
          <div className={styles.cardMore}>
            {member.bio ? <p className={styles.cardBio}>{member.bio}</p> : null}
            {member.tags?.length ? (
              <ul aria-label="Specialties" className={styles.cardTags}>
                {member.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export default function OurTeamPage() {
  return (
    <main className={`${styles.page} team-page`}>
      <Header active="who" />

      <div className={styles.top}>
        <section aria-labelledby="team-title" className={`${styles.wrap} ${styles.hero}`}>
          <h1 id="team-title">Our Team</h1>
          <p>The people powering HYBR: innovators obsessed with building what&apos;s next.</p>
        </section>
        <ContentDrop />
      </div>

      <NetworkMap />

      <section aria-labelledby="team-meet-title" className={`${styles.wrap} ${styles.meet}`}>
        <h2 className={styles.h2} id="team-meet-title">Meet the Team</h2>
        <p className={styles.body}>
          Our network model enables us to go further faster, be radically original,
          achieve greater lasting impact, and do so with ruthless efficiency
        </p>
      </section>

      <TeamTierBrowser
        afterRoster={(
          <section aria-labelledby="team-more-title" className={`${styles.wrap} ${styles.more}`} id="more-about-us">
            <h2 className={styles.h2} id="team-more-title">
              Empowering organizations to unlock new value, create impact, and shape tomorrow.
            </h2>
            <p className={styles.body}>
              Build what&apos;s next &mdash; collaborate, experiment, and create change
              with HYBR. Join a team where curiosity, creativity, and impact drive
              everything we do.
            </p>
            <div className={styles.moreButtons}>
              <Link className={styles.button} href="/who-we-are/careers">Join Us</Link>
              <Link className={styles.button} href="/what-we-do">What We Do</Link>
            </div>
          </section>
        )}
        membersByTier={Object.fromEntries(
          networkTiers.map((tier) => [
            tier.label,
            teamMembers
              .filter((member) => member.tier === tier.label)
              .map((member) => <TeamCard key={member.name} member={member} />),
          ]),
        )}
        tiers={networkTiers}
      />

      <Footer />
    </main>
  );
}
