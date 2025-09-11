import gsap from "gsap";
import AircraftsGridViewItem from "./AircraftsGridViewItem";
import { useGSAP } from "@gsap/react";
import type { SingleAircraft } from "../types/aircraft";

type GridViewProps = {
  aircrafts: SingleAircraft[]
}

export default function ({ aircrafts }: GridViewProps) {
  const { contextSafe } = useGSAP();

  const revealAnimation = () => {
    return contextSafe(() => {
      const tl = gsap.timeline({
        defaults: { ease: "sine.inOut", delay: .15 }
      });
      tl.to(".fade-in", { opacity: 1, scale: 1, duration: 0.3 });
      tl.to(".fade-in .overlay", { right: "-100%", ease: "sine.inOut", stagger: .03}, "=-.06");
    })()
  }


  if (aircrafts == undefined || aircrafts == null || !Array.isArray(aircrafts)) return;
  return (
    <ul className="flex flex-row justify-start items-center mx-auto relative w-[96%] max-w-[1680px] flex-wrap mb-4">
      {aircrafts.map((aircraft) => {
        return (
          <AircraftsGridViewItem
            key={aircraft.icaoCode}
            aircraft={aircraft}
            animationTrigger={revealAnimation}
          />
        );
      })}
    </ul>
  );
}
