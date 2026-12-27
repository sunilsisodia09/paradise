import Image from "next/image";
import Link from "next/link";
import { gallery } from "@/data/gallery";
export default function Gallery(){return <section className="section soft-bg"><div className="container"><div className="gallery-heading"><div><span className="eyebrow">POSTCARDS FROM THE ROAD</span><h2 className="section-title">A glimpse of what's out there.</h2></div><Link href="/gallery" className="text-link">View gallery ↗</Link></div><div className="home-gallery">{gallery.slice(0,3).map((src,i)=><div key={src} className={`gallery-tile tile-${i}`}><Image src={src} alt={`Travel destination ${i+1}`} fill sizes="(max-width:700px) 100vw,33vw"/></div>)}</div></div></section>}
