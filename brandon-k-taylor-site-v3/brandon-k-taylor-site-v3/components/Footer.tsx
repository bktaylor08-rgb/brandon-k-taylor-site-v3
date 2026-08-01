import Link from "next/link";

export function Footer() {
  return (
    <footer id="contact">
      <section className="newsletter" aria-labelledby="newsletter-title">
        <div><strong id="newsletter-title">Stay Informed. Stay Involved.</strong><p>Subscribe to updates and never miss important news, events, and opportunities.</p></div>
        <form action="https://formspree.io/f/REPLACE_ME" method="post">
          <label className="srOnly" htmlFor="newsletter-email">Email address</label>
          <input id="newsletter-email" name="email" type="email" placeholder="Enter your email address" required />
          <button className="button red" type="submit">Subscribe</button>
        </form>
      </section>
      <div className="footerTop">
        <div className="footerBrand"><span className="monogram">BKT</span><p>Proudly serving as your SDEC Committeeman for Congressional District 29 and Precinct Chair for Precinct 323.</p></div>
        <div><h4>Quick Links</h4><Link href="/about">About Brandon</Link><Link href="/priorities">Priorities</Link><Link href="/news">News & Updates</Link><Link href="/events">Events</Link></div>
        <div><h4>Connect</h4><a href="https://www.facebook.com/share/14tZewL" target="_blank" rel="noreferrer">Facebook</a><a href="#">Instagram</a><a href="#">X</a><a href="#">LinkedIn</a></div>
        <div><h4>Contact</h4><a href="mailto:brandonktaylor4texas@gmail.com">brandonktaylor4texas@gmail.com</a><p>Harris County, Texas</p><p>Serving Congressional District 29</p></div>
      </div>
      <div className="footerBottom"><span>© 2026 Brandon K. Taylor. All Rights Reserved.</span><span><Link href="/privacy">Privacy Policy</Link> · <Link href="/accessibility">Accessibility</Link> · <Link href="/terms">Terms of Use</Link></span><strong>★ ★ ★ Stronger Together.</strong></div>
    </footer>
  );
}
