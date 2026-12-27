import Image from "next/image";
import Link from "next/link";
import type { Destination } from "@/types/destination";
export default function DestinationCard({destination}:{destination:Destination}){return <Link className="destination-card" href={`/destinations/${destination.slug}`}><Image src={destination.image} alt={destination.title} fill sizes="(max-width:700px) 100vw,33vw"/><div><small>{destination.region}</small><h3>{destination.title}</h3><p>{destination.description}</p></div></Link>}
