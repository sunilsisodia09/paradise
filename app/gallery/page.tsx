import Image from "next/image";
import PageHero from "@/components/Common/PageHero";
import { gallery } from "@/data/gallery";
export default function GalleryPage(){return <><PageHero eyebrow="TRAVEL MOMENTS" title="A little inspiration for the road ahead." description="A collection of destination imagery to spark ideas for your next journey."/><section className="section"><div className="container gallery-page-grid">{gallery.map((src,i)=><div className="gallery-page-item" key={src}><Image src={src} alt={`Travel inspiration ${i+1}`} fill sizes="(max-width:700px) 100vw,33vw"/></div>)}</div></section></>}
