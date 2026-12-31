import { MapPin } from "lucide-react";
import { ComingSoonBox } from "@/components/coming-soon-box";
import { commonMessages } from "@/constants/messages/common";

/** Stands in for the map until the school sends its own Google Maps link:
    searching for the address marks other people's places. */
export function MapComingSoon() {
  return (
    <ComingSoonBox
      icon={MapPin}
      {...commonMessages.map}
      className="min-h-[340px] sm:min-h-[400px]"
    />
  );
}
