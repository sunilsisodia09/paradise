import PageHero from "@/components/Common/PageHero";
import { packages } from "@/data/packages";
import PackageCard from "@/components/Packages/PackageCard";
export default function PackagesPage(){return <><PageHero eyebrow="TRAVEL COLLECTION" title="Find your kind of getaway." description="Browse sample journeys and enquire for a personalized itinerary and quote."/><section className="section soft-bg"><div className="container package-grid">{packages.map(item=><PackageCard key={item.slug} item={item}/>)}</div></section></>}
