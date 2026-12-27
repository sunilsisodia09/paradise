import PageHero from "@/components/Common/PageHero";
import Link from "next/link";
import { pilgrimage } from "@/data/pilgrimage";
export default function PilgrimagePage(){return <><PageHero eyebrow="PILGRIMAGE JOURNEYS" title="Journeys of faith, planned with care." description="Explore pilgrimage options across Uttarakhand and enquire about the arrangements that suit you."/><section className="section"><div className="container pilgrim-grid">{pilgrimage.map(p=><Link href={`/pilgrimage/${p.slug}`} key={p.slug} className="service-card"><span className="eyebrow">UTTARAKHAND</span><h3>{p.title}</h3><p>{p.description}</p><b>Explore journey ↗</b></Link>)}</div></section></>}
