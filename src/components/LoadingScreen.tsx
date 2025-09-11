import { useGSAP } from "@gsap/react"
import gsap from "gsap";
import { useRef } from "react";

type LoadingScreenProps = {
  onDone:(args?:any) => any
}
export default function ({onDone}:LoadingScreenProps) {
  const airplaneIcon = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline({
      onStart: () => {
        gsap.to("body", { backgroundImage: "transparent" })
        gsap.to("html", { overflow: "hidden" })
      },
      onComplete: () => {
        setTimeout(onDone,500)
      },
      defaults: {
        ease:"power2.in",
      },
    });
    tl.from(".intro-logo",{scale:1.2,opacity:0,duration:1.5,ease:"power1.in"})
    tl.to(".overlay",{x:0,duration:1.8,delay:.8},"=-.7")
    tl.to(".overlay",{borderRadius:0,duration:.7},"=-.7")
  })
  return (
    <div className="bg-white absolute w-full h-full left-0 top-0 flex flex-col items-center justify-center">
      <h1 className="intro-logo flex flex-row items-center justify-center ml-2 relative -top-10 ">
        <img src="../src/assets/logo.svg" className="w-20 mr-3" alt="logo" />
        <span className="font-extrabold text-7xl">FlightFury</span>
        <span className="text-xl/12 ml-1 self-end ">&copy; Abderrahim</span>
      </h1>
      <div className="overlay bg-[radial-gradient(circle_at_0%_10%,#f8e2d3,#EDDBC9)] absolute left-0 w-[100%] h-full" style={{ borderRadius: "40%", transform: "translateX(-125%)" }}>
        <img src="../src/assets/icons/airplane_icon.svg" ref={airplaneIcon} className="max-w-1/5 rotate-90 relative top-1/2 -translate-y-1/2 -right-[98%]" alt="" />
      </div>
    </div>
  )
}