import type { Service } from "@/types/service";
export const services: Service[] = [
  { title: "Flight Bookings", slug: "flights", description: "Compare convenient flight options for your next journey.", icon: "plane" },
  { title: "Hotel Reservations", slug: "hotels", description: "Find comfortable stays for every kind of traveller.", icon: "hotel" },
  { title: "Visa Assistance", slug: "visa-assistance", description: "Get organized guidance for travel documentation.", icon: "file" },
  { title: "Tour Packages", slug: "tour-packages", description: "Explore curated holidays for families and friends.", icon: "map" },
  { title: "Pilgrim Tours", slug: "pilgrim-tours", description: "Plan meaningful journeys to revered destinations.", icon: "mountain" },
  { title: "Charter Bookings", slug: "charter-bookings", description: "Enquire about private charter travel arrangements.", icon: "send" },
  { title: "Cab Transfers", slug: "cab-transfers", description: "Arrange point-to-point local and outstation transfers.", icon: "car" },
  { title: "Bus & Train Bookings", slug: "bus-train-bookings", description: "Plan convenient surface transport connections.", icon: "bus" },
  { title: "Travel Insurance", slug: "travel-insurance", description: "Understand travel protection options before departure.", icon: "shield" }
];
