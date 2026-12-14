import Galleria from "@/components/Galleria";
import { PROGETTI } from "@/lib/progetti";

export default function ProgettiHome() {
  return <Galleria progetti={PROGETTI} home />;
}
