export function PageHero({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return <section className="pageHero"><p className="eyebrowSmall">{eyebrow}</p><h1>{title}</h1><div className="divider"><span>★</span></div><p>{copy}</p></section>;
}
