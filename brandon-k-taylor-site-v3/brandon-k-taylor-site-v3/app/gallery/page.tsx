import { PageHero } from "@/components/PageHero";
export const metadata = { title: "Photo Gallery" };
export default function Page(){return <><PageHero eyebrow="Leadership in action" title="Photo Gallery" copy="Scenes from community meetings, voter outreach, mentorship, speaking engagements, and public service."/><section className="pageShell"><div className="galleryGrid"><img src="/images/leadership-community.jpg" alt="Brandon K. Taylor with a community leader"/><img src="/images/leadership-speaking.jpg" alt="Brandon K. Taylor speaking at a community meeting"/></div></section></>}
