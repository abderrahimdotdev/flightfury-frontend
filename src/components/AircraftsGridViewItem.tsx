import { Link } from "react-router";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import utils from "../scripts/utils";
import type { SingleAircraft } from "../types/aircraft";

gsap.registerPlugin(useGSAP);

type GridViewItemProps = {
  aircraft: SingleAircraft,
  animationTrigger:any
}

export default function ({ aircraft,animationTrigger }: GridViewItemProps) {
  const item = useRef(null);
  const aircraftImg = useRef(null);

  function setBorderColor(img: HTMLImageElement) {
    if (img == null || img.nodeName.toLocaleLowerCase() != "img") return;
    const dominantColor = utils.getDominantColorFromImage(img);
    const stylesMap = [
      {
        target:item.current,
        styles:{
          borderColor: dominantColor,
          boxShadow:`0 12px 12px ${dominantColor}66`,
          backgroundColor: `${dominantColor}88`
        }
      },
      {
        target: item.current.getElementsByClassName("gradient-bg")[0],
        styles:{
          backgroundImage:`linear-gradient(to top,${dominantColor},transparent)`
        }
      },
      {
        target: item.current.getElementsByClassName("text-wrapper")[0],
        styles: {
          backgroundColor: dominantColor
        }
      }
    ]
    
    stylesMap.forEach((el)=>{
      for(const style in el.styles){
        el.target.style[style] = el.styles[style];
      }
    })

    
    const overlay = utils.createOverlay(dominantColor);
    item?.current.appendChild(overlay);

    animationTrigger()
  }
  
  useGSAP(()=>{
    gsap.set(".fade-in", { opacity: 0, scale: 0.9 });
  },[item])

  return (
    <li className="fade-in h-[275px] aspect-[3/4] relative bg-transparent m-6 rounded-3xl border-6 border-transparent overflow-hidden"
      ref={item}
      key={aircraft.icaoCode}>
      <Link to={`${aircraft.icaoCode}`} className="left-0 top-0 w-full h-full flex flex-col items-center justify-start relative">
        <span className="bg-[#00000022] text-white absolute right-2 top-2 px-4 py-0.5 text-sm rounded-full z-10">{aircraft.physicalClassEngine}</span>
        <div className="w-full h-9/12 flex flex-col items-center justify-center rounded-t-3xl">
          <img src={`/src/assets/images/aircrafts/${aircraft.icaoCode}.png`} alt={aircraft.icaoCode} onLoad={(e) => setBorderColor(e.target)} ref={aircraftImg} className="h-fit w-9/12 relative -top-4" />
          <div className="gradient-bg bg-transparent w-full h-1/3 absolute bottom-1/3"></div>
        </div>
        <div className="text-wrapper absolute h-1/3 w-full bottom-0 p-3 flex flex-col justify-start items-start space-y-0 text-white rounded-b-2xl">
          <strong className="text-xl text-shadow-xs text-shadow-black">
            {aircraft.icaoCode}
          </strong>
          <span className="text-sm text-shadow-xs text-shadow-black">
            {aircraft.manufacturer}
          </span>
        </div>
      </Link>
    </li>
  );
}
