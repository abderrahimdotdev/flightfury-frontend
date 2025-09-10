import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

export default function () {
  const container = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power2.inOut" }, });
      tl.set(".gradient-shadow", { opacity: 0, scale: .5 })

      tl.from(container.current, { opacity: 0, rotateX: -90, duration: 1.1 })
      tl.from(".fade-in", { opacity: 0, stagger: 0.09, }, "=-.33");
      tl.to(".gradient-shadow", { opacity: 1, scale: 1, duration: 1 }, "=-1")
      tl.from("#memoji", { opacity: 0, y: -6, scale: .95, ease: "sine.inOut", duration: .5, }, "=-.6");
    },
    { 
      revertOnUpdate: true, 
    }
  );
  return (
    <div className="flex flex-row mx-auto w-[96%] max-w-[1620px] justify-center p-28 space-x-20">
      <div className="" ref={container}>
        <div className="gradient-shadow bg-[linear-gradient(135deg,#8e44ad,#f39c12)] absolute w-full h-full left-0 top-0 -z-10 rounded-2xl blur-3xl"></div>
        <div className="p-24 bg-white flex flex-col relative rounded-2xl">
          <h1 className="fade-in text-5xl font-black mb-6">Hello</h1>
          <p className="fade-in text-2xl">
            I'm Abderrahim, a full stack software engineer. 😊
          </p>
          <span className="fade-in text-xl mt-6 mb-4">Let's connect:</span>
          <ul className="text-xl flex flex-col space-y-4 mb-10">
            <li className="fade-in">👉<a href="https://github.com/abderrahimdotdev" className="font-bold" target="_blank">Github</a></li>
            <li className="fade-in">👉 <a href="https://www.linkedin.com/in/abderrahimdotdev" className="font-bold" target="_blank">LinkedIn</a></li>
          </ul>
          <a href="https://github.com/abderrahimdotdev" className="fade-in text-xl font-bold" target="_blank">👨🏻‍💻 www.abderrahim.dev</a>
        </div>
      </div>
      <div className="max-w-[280px] flex flex-col justify-center relative after:absolute after:w-40 after:h-20 after:bg-[hsl(42,6%,50%)] after:rounded-full after:blur-xl after:bottom-8 after:left-1/2 after:-translate-x-1/2 after:-z-10" id="memoji">
        <img src="/src/assets/images/me.png" alt="Abderrahim" className="-mt-20" />
      </div>
    </div>
  );
}
