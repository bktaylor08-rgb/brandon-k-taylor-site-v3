import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { events, news, priorities, resources } from "@/data/site";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Brandon K. Taylor serves Congressional District 29 through voter engagement, community leadership, small-business advocacy, and mentorship.",
  openGraph: {
    title: "Brandon K. Taylor | Serving Congressional District 29",
    description:
      "Building stronger communities through leadership, service, and civic engagement.",
    type: "website",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <div className="heroGlow" aria-hidden="true" />

        <div className="heroCopy">
          <Image
            src="/images/brandon-logo.png"
            alt="Brandon K. Taylor, SDEC Committeeman for Congressional District 29"
            width={320}
            height={320}
            className="heroLogo"
            priority
          />

          <p className="eyebrow">Serving Congressional District 29.</p>

          <h1 id="home-title">
            Building Stronger
            <br />
            <span>Communities.</span>
          </h1>

          <div className="divider" aria-hidden="true">
            <span>★</span>
          </div>

          <ul className="roles">
            <li>SDEC Committeeman · Congressional District 29</li>
            <li>Precinct Chair · Precinct 323</li>
            <li>
              Executive Committee Secretary · Texas Democratic Small Business
              Caucus
            </li>
          </ul>

          <h2>
            Stronger <span>Together.</span>
          </h2>

          <p className="mission">
            Committed to expanding voter participation, strengthening
            neighborhoods, supporting small businesses, and developing the next
            generation of community leaders.
          </p>

          <div className="actions">
            <Link className="button red" href="/volunteer">
              Get Involved <span aria-hidden="true">›</span>
            </Link>
            <Link className="button navy" href="/volunteer">
              Volunteer <span aria-hidden="true">›</span>
            </Link>
            <Link className="button outline" href="/contact">
              Contact Brandon <span aria-hidden="true">›</span>
            </Link>
          </div>
        </div>

        <div className="heroPortrait">
          <div className="flagStar" aria-hidden="true">
            ★
          </div>
          <Image
            src="/images/brandon-headshot.jpg"
            alt="Brandon K. Taylor wearing a navy suit and red tie"
            fill
            priority
            sizes="(max-width: 800px) 100vw, 48vw"
          />
        </div>
      </section>

      <section className="deskAndPriorities" aria-label="Message and priorities">
        <article className="desk card">
          <p className="sectionKicker">A Message from Brandon</p>
          <h3>From My Desk</h3>
          <p>
            This month, I have been meeting with community leaders across CD29
            to discuss voter engagement, neighborhood revitalization, and small
            business development. I am inspired by the passion and dedication
            of the people in our communities.
          </p>
          <p>
            Together, we will continue to listen, lead, and take action to build
            a brighter future for all of CD29.
          </p>
          <Image
            src="/images/brandon-signature.png"
            alt="Brandon K. Taylor signature"
            width={360}
            height={120}
            className="deskSignature"
          />
          <strong>Brandon K. Taylor</strong>
          <small>SDEC Committeeman, CD 29</small>
        </article>

        <div className="priorityGrid">
          {priorities.map((priority) => (
            <article className="priority" key={priority.title}>
              <div className="roundIcon" aria-hidden="true">
                {priority.icon}
              </div>
              <h3>{priority.title}</h3>
              <p>{priority.text}</p>
              <Link href={priority.href}>Learn More ›</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="homeSection" aria-labelledby="updates-title">
        <div className="homeSectionHeader">
          <div>
            <p className="sectionKicker">Stay Informed</p>
            <h2 id="updates-title">News &amp; Upcoming Events</h2>
          </div>
          <p>
            Follow the latest community updates and find opportunities to join
            us in person.
          </p>
        </div>

        <div className="contentGrid">
          <article className="panel newsPanel">
            <div className="sectionHeading">
              <h3>Latest News &amp; Updates</h3>
              <Link href="/news">View All News ›</Link>
            </div>

            <div className="newsList">
              {news.map((item, index) => (
                <article className="newsItem" key={item.title}>
                  <div className="newsThumb" aria-hidden="true">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div>
                    <small>{item.date}</small>
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                    <Link href="/news">Read More ›</Link>
                  </div>
                </article>
              ))}
            </div>
          </article>

          <article className="panel eventsPanel">
            <div className="sectionHeading">
              <h3>Upcoming Events</h3>
              <Link href="/events">View All Events ›</Link>
            </div>

            <div className="eventGrid">
              {events.map((event) => {
                const isExternal = event.href.startsWith("http");

                return (
                  <article className="eventCard" key={event.title}>
                    <div className="eventCalendarIcon" aria-hidden="true">
                      <span className="eventMonth">{event.month}</span>
                      <strong className="eventDay">{event.day}</strong>
                    </div>

                    <div className="eventContent">
                      <h3>{event.title}</h3>
                      <p className="eventDate">{event.date}</p>
                      <p className="eventTime">{event.time}</p>
                      <p className="eventLocation">
                        <strong>{event.location}</strong>
                      </p>
                      <p className="eventAddress">{event.address}</p>
                      <p className="eventDescription">{event.description}</p>

                      <a
                        className="eventRsvpButton"
                        href={event.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                      >
                        {event.cta} <span aria-hidden="true">›</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </article>
        </div>
      </section>

      <section className="resourcesSection" aria-labelledby="resources-title">
        <div className="sectionHeading">
          <div>
            <p className="sectionKicker sectionKickerLight">Useful Links</p>
            <h3 id="resources-title">Community Resources</h3>
          </div>
          <Link href="/resources">View All Resources ›</Link>
        </div>

        <div className="resourceGrid">
          {resources.map((resource) => {
            const isExternal = resource.href.startsWith("http");

            return (
              <a
                className="resourceCard"
                href={resource.href}
                key={resource.label}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
              >
                <span>{resource.label}</span>
                <b aria-hidden="true">›</b>
              </a>
            );
          })}
        </div>
      </section>

      <section className="leadership" aria-labelledby="leadership-title">
        <div className="sectionHeading">
          <div>
            <p className="sectionKicker">Service in the Community</p>
            <h3 id="leadership-title">Leadership in Action</h3>
          </div>
          <Link href="/gallery">View All Photos ›</Link>
        </div>

        <div className="photoGrid">
          <figure>
            <Image
              src="/images/leadership-community.jpg"
              alt="Brandon K. Taylor with a community leader"
              width={1200}
              height={900}
              sizes="(max-width: 700px) 100vw, 45vw"
            />
            <figcaption>Community leadership and partnership</figcaption>
          </figure>

          <figure>
            <Image
              src="/images/leadership-speaking.jpg"
              alt="Brandon K. Taylor speaking at a community meeting"
              width={1200}
              height={900}
              sizes="(max-width: 700px) 100vw, 55vw"
            />
            <figcaption>Speaking and listening in our community</figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
