import Image from "next/image";
import davinciIcon from "@/components/icons/DaVinci-Resolve-Logo.png";

export default function DavinciResolveIcon() {
  return (
    <Image src={davinciIcon} alt="DaVinci Resolve Logo" className="size-12 object-cover" />
  );
}
