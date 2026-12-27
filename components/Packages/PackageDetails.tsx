import type { TourPackage } from "@/types/package";
import Link from "next/link";
export default function PackageDetails({item}:{item:TourPackage}){return <div className="detail-panel"><span className="eyebrow">{item.location} · {item.duration}</span><h2>{item.title}</h2><p>{item.description}</p><p>Package pricing and availability depend on travel dates, group size and selected inclusions. Contact us for a tailored quote.</p><Link className="btn" href={`/booking?destination=${encodeURIComponent(item.title)}`}>Enquire about this trip ↗</Link></div>}
