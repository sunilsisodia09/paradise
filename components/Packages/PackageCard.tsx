import Image from "next/image";
import Link from "next/link";
import type { TourPackage } from "@/types/package";
export default function PackageCard({item}:{item:TourPackage}){return <article className="package-card"><div className="package-image"><Image src={item.image} alt={item.title} fill sizes="(max-width:700px) 100vw,33vw"/></div><div className="package-info"><span>{item.duration} · {item.location}</span><h3>{item.title}</h3><p>{item.description}</p><div><b>{item.price}</b><Link href={`/packages/${item.slug}`}>View details ↗</Link></div></div></article>}
