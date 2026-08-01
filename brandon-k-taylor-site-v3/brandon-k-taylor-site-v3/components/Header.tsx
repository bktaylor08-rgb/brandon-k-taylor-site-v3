import Link from "next/link";
import { navigation } from "@/data/site";

export function Header() {
  return (
    <header className="siteHeader">
      <Link className="brand" href="/" aria-label="Brandon K. Taylor home">
        <span className="monogram" aria-hidden="true">BKT</span>
        <span><strong>BRANDON K. TAYLOR</strong><small>SDEC COMMITTEEMAN · CD 29</small></span>
      </Link>
      <nav aria-label="Main navigation">
        {navigation.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
      <Link className="button red navButton" href="/volunteer">Volunteer</Link>
    </header>
  );
}
