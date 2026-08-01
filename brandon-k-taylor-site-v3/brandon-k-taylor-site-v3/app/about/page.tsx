import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About Brandon",
  description:
    "Learn about Brandon K. Taylor’s professional experience, public service, values, and commitment to Congressional District 29.",
};

const glanceItems = [
  ["Current Role", "SDEC Committeeman — Congressional District 29"],
  ["Community Leadership", "Precinct Chair — Precinct 323"],
  ["Profession", "Chief Operating Officer / Project Manager"],
  ["Education", "MBA — University of Houston–Downtown"],
  ["Undergraduate Degree", "B.S. in Economics — University of Houston"],
  ["Professional Certification", "Project Management Professional (PMP)®"],
  [
    "Focus Areas",
    "Civic Engagement • Community Leadership • Small Business Advocacy • Mentorship",
  ],
  ["Guiding Principle", "Stronger Together"],
];

const commitments = [
  {
    icon: "♥",
    title: "Public Service",
    copy: "Serving with integrity, accountability, transparency, and a focus on putting people first.",
  },
  {
    icon: "✓",
    title: "Civic Engagement",
    copy: "Helping every eligible citizen understand the importance of voting and encouraging active participation in our democracy.",
  },
  {
    icon: "◆",
    title: "Small Business",
    copy: "Advocating for policies and partnerships that allow entrepreneurs and local businesses to thrive.",
  },
  {
    icon: "★",
    title: "Leadership Development",
    copy: "Investing in future leaders through mentorship, education, and meaningful opportunities to serve.",
  },
];

const journey = [
  ["Bachelor of Science in Economics", "University of Houston"],
  [
    "Project Management Professional (PMP)®",
    "Professional certification",
  ],
  [
    "Master of Business Administration",
    "University of Houston–Downtown",
  ],
  [
    "Chief Operating Officer / Project Manager",
    "Jaymark Engineering Corporation",
  ],
  [
    "Precinct Chair — Precinct 323",
    "Grassroots community leadership",
  ],
  [
    "SDEC Committeeman — Congressional District 29",
    "State Democratic Executive Committee",
  ],
  [
    "Executive Committee Secretary",
    "Texas Democratic Small Business Caucus",
  ],
  [
    "Continuing the Mission",
    "Strengthening communities through service, collaboration, and civic engagement",
  ],
];

const values = [
  [
    "Service",
    "Working to expand civic participation through voter education, outreach, and community engagement.",
  ],
  [
    "Leadership",
    "Leading engineering and construction projects while fostering collaboration, accountability, and organizational excellence.",
  ],
  [
    "Mentorship",
    "Encouraging and investing in future leaders by sharing knowledge, building confidence, and creating opportunities for growth.",
  ],
  [
    "Community",
    "Partnering with neighbors, organizations, and local leaders to strengthen communities and improve quality of life.",
  ],
];

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="about-title">
        <div className={styles.heroBackdrop} aria-hidden="true" />

        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>About</p>

          <h1 id="about-title">Brandon K. Taylor</h1>

          <p className={styles.tagline}>
            Dedicated to Service. Committed to Community.
          </p>

          <p className={styles.intro}>
            Serving others through leadership, civic engagement, and a
            steadfast commitment to building stronger communities.
          </p>
        </div>
      </section>

      <section
        className={styles.storySection}
        aria-labelledby="story-title"
      >
        <div className={styles.storyGrid}>
          <div className={styles.portraitWrap}>
            <Image
              src="/images/brandon-about-portrait.jpg"
              alt="Brandon K. Taylor in a navy suit and red tie"
              width={1365}
              height={2048}
              className={styles.portrait}
              sizes="(max-width: 850px) 88vw, 33vw"
              priority
            />
          </div>

          <article className={styles.storyCopy}>
            <p className={styles.sectionLabel}>Meet Brandon</p>

            <h2 id="story-title">My Story</h2>

            <div className={styles.redRule} aria-hidden="true" />

            <p>
              Public service has never been about holding a title—it has
              always been about serving people. Throughout my career in
              business, community leadership, and civic engagement, I have
              believed that meaningful change begins with listening, building
              relationships, and bringing people together to solve challenges.
            </p>

            <p>
              As a husband, father, business executive, mentor, and community
              leader, I have been privileged to serve in many capacities.
              These experiences have strengthened my belief that effective
              leadership is rooted in integrity, collaboration, and a genuine
              commitment to improving the lives of others.
            </p>

            <p>
              Today, I am honored to serve as the State Democratic Executive
              Committee (SDEC) Committeeman for Congressional District 29 and
              as the Precinct Chair for Precinct 323. In these roles, I work
              to expand civic participation, strengthen our communities,
              support small businesses, and encourage the next generation of
              leaders through mentorship and service.
            </p>

            <p>
              Whether leading complex projects in the private sector or
              working alongside neighbors and community organizations, my goal
              remains the same: to leave every community stronger than I found
              it.
            </p>
          </article>

          <aside className={styles.glance} aria-labelledby="glance-title">
            <h2 id="glance-title">At a Glance</h2>

            <dl>
              {glanceItems.map(([term, description]) => (
                <div key={term} className={styles.glanceRow}>
                  <dt>{term}</dt>

                  <dd
                    className={
                      term === "Guiding Principle"
                        ? styles.principle
                        : undefined
                    }
                  >
                    {description}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section
        className={styles.section}
        aria-labelledby="commitment-title"
      >
        <header className={styles.sectionHeader}>
          <p className={styles.sectionLabel}>Purpose in Practice</p>
          <h2 id="commitment-title">My Commitment</h2>
        </header>

        <div className={styles.commitmentGrid}>
          {commitments.map((item) => (
            <article key={item.title} className={styles.commitmentCard}>
              <span className={styles.iconCircle} aria-hidden="true">
                {item.icon}
              </span>

              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.detailsSection}>
        <div className={styles.detailsGrid}>
          <article
            className={styles.detailCard}
            aria-labelledby="journey-title"
          >
            <h2 id="journey-title">Leadership Journey</h2>

            <ol className={styles.timeline}>
              {journey.map(([title, detail]) => (
                <li key={title}>
                  <strong>{title}</strong>
                  <span>{detail}</span>
                </li>
              ))}
            </ol>
          </article>

          <article
            className={styles.detailCard}
            aria-labelledby="credentials-title"
          >
            <h2 id="credentials-title">
              Credentials &amp; Affiliations
            </h2>

            <div className={styles.credentialGroup}>
              <h3>Education</h3>

              <p>
                Master of Business Administration (MBA) — University of
                Houston–Downtown
              </p>

              <p>
                Bachelor of Science in Economics — University of Houston
              </p>
            </div>

            <div className={styles.credentialGroup}>
              <h3>Professional Certification</h3>
              <p>Project Management Professional (PMP)®</p>
            </div>

            <div className={styles.credentialGroup}>
              <h3>Professional Leadership</h3>

              <p>
                Chief Operating Officer / Project Manager — Jaymark
                Engineering Corporation
              </p>
            </div>

            <div className={styles.credentialGroup}>
              <h3>Public Service</h3>

              <p>SDEC Committeeman — Congressional District 29</p>
              <p>Precinct Chair — Precinct 323</p>

              <p>
                Executive Committee Secretary — Texas Democratic Small
                Business Caucus
              </p>
            </div>

            <div className={styles.credentialGroup}>
              <h3>Professional &amp; Academic Honors</h3>

              <p>
                Beta Gamma Sigma International Business Honor Society
              </p>

              <p>National Society of Leadership and Success</p>
            </div>
          </article>

          <article
            className={styles.detailCard}
            aria-labelledby="values-title"
          >
            <h2 id="values-title">Values in Action</h2>

            <div className={styles.valuesList}>
              {values.map(([title, copy]) => (
                <div key={title} className={styles.valueItem}>
                  <span aria-hidden="true">★</span>

                  <div>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section
        className={styles.actionSection}
        aria-labelledby="action-title"
      >
        <header className={styles.sectionHeader}>
          <p className={styles.sectionLabel}>Service Beyond Titles</p>
          <h2 id="action-title">Leadership in Action</h2>
        </header>

        <p className={styles.centeredCopy}>
          Leadership is best demonstrated through action. These moments
          reflect my ongoing commitment to serving our community through
          speaking engagements, community meetings, mentorship, voter
          outreach, and support for small businesses.
        </p>

        <div className={styles.photoGrid}>
          <figure>
            <Image
              src="/images/leadership-speaking.jpg"
              alt="Brandon speaking at a community event"
              width={1200}
              height={800}
              sizes="(max-width: 760px) 100vw, 50vw"
            />

            <figcaption>Speaking Engagements</figcaption>
          </figure>

          <figure>
            <Image
              src="/images/leadership-community.jpg"
              alt="Brandon participating in a community gathering"
              width={1200}
              height={800}
              sizes="(max-width: 760px) 100vw, 50vw"
            />

            <figcaption>Community Leadership</figcaption>
          </figure>
        </div>
      </section>

      <section
        className={styles.lookingAhead}
        aria-labelledby="looking-title"
      >
        <div>
          <p className={styles.sectionLabel}>The Work Continues</p>

          <h2 id="looking-title">Looking Ahead</h2>

          <p>
            The work of building stronger communities is never complete. I
            remain committed to expanding civic participation, supporting
            economic opportunity, mentoring future leaders, and fostering
            partnerships that bring people together around common goals.
          </p>

          <p>
            I believe our greatest progress comes when we listen to one
            another, work together, and remain focused on serving our
            communities with integrity and purpose.
          </p>

          <p className={styles.closingStatement}>
            Together, we can build stronger communities, create greater
            opportunities, and leave a lasting impact for future generations.
          </p>
        </div>

        <Image
          src="/images/brandon-signature.png"
          alt="Brandon K. Taylor signature"
          width={1400}
          height={280}
          className={styles.signature}
          sizes="(max-width: 760px) 80vw, 300px"
        />
      </section>

      <section className={styles.cta} aria-labelledby="cta-title">
        <div>
          <h2 id="cta-title">
            Let&apos;s Build Stronger Communities Together
          </h2>

          <p>
            Whether you are interested in volunteering, attending a community
            event, partnering on a local initiative, or simply staying
            informed, I invite you to join me in making a positive difference.
          </p>
        </div>

        <div className={styles.ctaButtons}>
          <Link
            href="/volunteer"
            className={`${styles.ctaButton} ${styles.primary}`}
          >
            Volunteer
          </Link>

          <Link
            href="/resources"
            className={`${styles.ctaButton} ${styles.secondary}`}
          >
            Community Resources
          </Link>

          <Link
            href="/contact"
            className={`${styles.ctaButton} ${styles.outline}`}
          >
            Contact Brandon
          </Link>
        </div>
      </section>
    </main>
  );
}
