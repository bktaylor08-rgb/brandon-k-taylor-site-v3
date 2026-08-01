import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Priorities | Brandon K. Taylor",
  description:
    "Explore Brandon K. Taylor's priorities for voter participation, small businesses, stronger communities, mentorship, civic education, and economic opportunity.",
};

const priorities = [
  {
    id: "voter-participation",
    number: "01",
    icon: "✓",
    title: "Expanding Voter Participation",
    summary:
      "Building a culture of year-round civic engagement so every eligible voter can make their voice heard.",
    points: [
      "Voter registration drives",
      "Election education",
      "Precinct engagement",
      "Block walking and community outreach",
      "Year-round civic participation",
    ],
    vision:
      "Create a culture where voting becomes a lifelong habit rather than an occasional event.",
  },
  {
    id: "small-business",
    number: "02",
    icon: "◆",
    title: "Supporting Small Businesses",
    summary:
      "Connecting entrepreneurs with resources, partnerships, and opportunities that strengthen local economies.",
    points: [
      "Access to business resources",
      "Community partnerships",
      "Economic development",
      "Small-business advocacy",
      "Workforce support",
    ],
    vision:
      "Help local businesses thrive while creating stronger neighborhoods and better opportunities for families.",
  },
  {
    id: "stronger-communities",
    number: "03",
    icon: "★",
    title: "Strengthening Communities",
    summary:
      "Bringing residents, nonprofits, schools, faith organizations, and civic leaders together around shared goals.",
    points: [
      "Neighborhood engagement",
      "Community partnerships",
      "Public-safety collaboration",
      "Volunteerism",
      "Local problem solving",
    ],
    vision: "Build stronger relationships that create stronger communities.",
  },
  {
    id: "leadership-mentorship",
    number: "04",
    icon: "↗",
    title: "Leadership Development & Mentorship",
    summary:
      "Preparing the next generation to lead through guidance, service, education, and real opportunities.",
    points: [
      "Mentorship",
      "Youth leadership",
      "Professional development",
      "Volunteer leadership",
      "Community service",
    ],
    vision:
      "Develop leaders who will continue serving long after today's challenges have passed.",
  },
  {
    id: "civic-education",
    number: "05",
    icon: "i",
    title: "Civic Education & Transparency",
    summary:
      "Making public information understandable, accessible, and useful so residents can participate with confidence.",
    points: [
      "Public education",
      "Government transparency",
      "Meeting updates",
      "Community newsletters",
      "Open communication",
    ],
    vision:
      "Empower citizens with knowledge that encourages participation and accountability.",
  },
  {
    id: "economic-opportunity",
    number: "06",
    icon: "$",
    title: "Economic Opportunity",
    summary:
      "Expanding pathways to stability through education, workforce development, entrepreneurship, and investment.",
    points: [
      "Workforce development",
      "Career readiness",
      "Economic growth",
      "Infrastructure",
      "Community investment",
    ],
    vision:
      "Create opportunities that allow individuals, families, and businesses to succeed.",
  },
];

export default function PrioritiesPage() {
  return (
    <main className="priorities-page">
      <section className="priorities-hero" aria-labelledby="priorities-title">
        <div className="priorities-hero-overlay" aria-hidden="true" />
        <div className="priorities-hero-inner">
          <p className="priorities-eyebrow">A stronger future for every community</p>
          <h1 id="priorities-title">Priorities</h1>
          <p>
            Building stronger communities through service, leadership, civic
            engagement, and opportunity.
          </p>
        </div>
      </section>

      <section className="priorities-intro">
        <div className="priorities-intro-grid">
          <div className="priorities-portrait-frame">
            <Image
              src="/images/brandon-about-portrait.jpg"
              alt="Brandon K. Taylor"
              width={1365}
              height={2048}
              className="priorities-portrait"
              sizes="(max-width: 820px) 88vw, 32vw"
              priority
            />
          </div>
          <div className="priorities-intro-copy">
            <p className="priorities-label">A practical agenda for service</p>
            <h2>Building Stronger Communities Together</h2>
            <div className="priorities-rule" aria-hidden="true" />
            <p>
              My commitment to public service is grounded in a simple belief:
              when communities are informed, engaged, and working together,
              everyone benefits.
            </p>
            <p>
              As SDEC Committeeman for Congressional District 29, Precinct Chair
              for Precinct 323, Chief Operating Officer and Project Manager,
              mentor, and community advocate, I strive to bring people together
              to create lasting, positive change.
            </p>
            <p className="priorities-emphasis">
              These six priorities guide my work every day.
            </p>
          </div>
        </div>
      </section>

      <section className="priorities-overview" aria-labelledby="focus-title">
        <header className="priorities-heading">
          <p className="priorities-label">Six connected priorities</p>
          <h2 id="focus-title">Areas of Focus</h2>
        </header>
        <div className="priorities-card-grid">
          {priorities.map((priority) => (
            <article className="priorities-card" key={priority.id}>
              <span className="priorities-icon" aria-hidden="true">{priority.icon}</span>
              <h3>{priority.title}</h3>
              <p>{priority.summary}</p>
              <a href={`#${priority.id}`}>Learn More ↓</a>
            </article>
          ))}
        </div>
      </section>

      <section className="priorities-details">
        <div className="priorities-details-wrap">
          {priorities.map((priority, index) => (
            <article
              id={priority.id}
              className={`priorities-detail-row ${
                index % 2 === 1 ? "priorities-detail-reverse" : ""
              }`}
              key={priority.id}
            >
              <div className="priorities-detail-visual" aria-hidden="true">
                <span>{priority.number}</span>
                <strong>{priority.icon}</strong>
              </div>
              <div className="priorities-detail-copy">
                <p className="priorities-label">Priority {index + 1}</p>
                <h2>{priority.title}</h2>
                <p>{priority.summary}</p>
                <h3>My focus includes:</h3>
                <ul>
                  {priority.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
                <div className="priorities-vision">
                  <span>Vision</span>
                  <p>{priority.vision}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="priorities-quote">
        <div>
          <blockquote>
            “Leadership begins with service, and service begins with listening.”
          </blockquote>
          <Image
            src="/images/brandon-signature.png"
            alt="Brandon K. Taylor signature"
            width={1400}
            height={280}
            className="priorities-signature"
          />
          <p>Brandon K. Taylor</p>
        </div>
      </section>

      <section className="priorities-cta" aria-labelledby="priorities-cta-title">
        <div className="priorities-cta-copy">
          <p className="priorities-cta-eyebrow">Stronger Together</p>
          <h2 id="priorities-cta-title">Together, We Can Build a Stronger Future</h2>
          <p>
            Real progress happens when people come together with a shared purpose.
            Every person has a role to play in strengthening our communities.
          </p>
        </div>
        <div className="priorities-cta-buttons">
          <Link href="/volunteer" className="priorities-button-primary">Volunteer</Link>
          <Link href="/contact" className="priorities-button-secondary">Contact Brandon</Link>
          <a href="https://vote.gov/" target="_blank" rel="noopener noreferrer" className="priorities-button-outline">Register to Vote</a>
        </div>
      </section>
    </main>
  );
}
