import { destinations } from "@/data/destinations";
import DestinationCard from "./DestinationCard";
export default function DestinationGrid(){return <div className="destination-grid">{destinations.map(destination=><DestinationCard key={destination.slug} destination={destination}/>)}</div>}
