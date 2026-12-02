import Image from "next/image";
import { Stage } from "@/components/Stage";
import { DesktopGate } from "@/components/DesktopGate";
import { Pill } from "@/components/Pill";
import { ArrowIcon } from "@/components/Icons";
import { FilmButtons } from "@/components/FilmLightbox";
import { site, fullFilmHref } from "@/lib/content";

export default function LandingPage() {
  return (
    <>
      <DesktopGate />
      <Stage variant="landing">
        <div className="rail">
          <div className="landing__logo">
            <Image src="/brand/logo-with-slogan.webp"
                   alt="Beirut Duty Free, operated by PAC — Between Home and Away"
                   width={1024} height={326} priority />
          </div>

          <Pill label="Enter media kit" icon={<ArrowIcon />} href="/about-bdf" outline />
          <FilmButtons outline items={[{ id: "full", label: "Watch film", src: fullFilmHref }]} />

          <div className="landing__meta">
            <span><strong>CAMPAIGN</strong> | {site.campaign}</span>
            <span><strong>LAUNCH DATE</strong> | {site.launchDate}</span>
          </div>
        </div>
      </Stage>
    </>
  );
}
