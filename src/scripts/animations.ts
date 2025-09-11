import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import utils from "./utils";

const animations = {
    useHomePageAnimation: (dependencies: unknown[]) => {
        return useGSAP(() => {
            const highlightImg = document.getElementById("highlight-img");
            if (!highlightImg) return;
            gsap.set(highlightImg, { opacity: 0, x: "+=6" });
            const tl = gsap.timeline({ defaults: { ease: "sine.inOut", }, });

            tl.timeScale(.8)
            tl.from(".pop-up", { scale: .98, opacity: 0, ease: "power2", stagger: .1 })
            document.querySelectorAll(".pop-up").forEach(el => el.appendChild(utils.createOverlay("linear-gradient(135deg,#ffffff,#EDDBC9)")));
            tl.to(".overlay", {
                right: "-100%", stagger: .04, onComplete: () => {
                    gsap.set(".overlay", { display: "none" })
                    gsap.set(".pop-up", { overflow: "visible" })
                }
            }, "=-.4")
            tl.to(highlightImg, { x: 0, opacity: 1, ease: "sine.out", duration: 1 }, "=-.05")
            tl.from(".slide-up", { opacity: 0, y: 8, ease: "power1", duration: .3 }, "=-.8");
            tl.from(".fade-in", { opacity: 0, stagger: 0.1 }, "=-1.3")
        }, {
            dependencies: dependencies,
            revertOnUpdate: true
        });
    },
    useAboutPageAnimation: () => {
        return useGSAP(
            () => {
                const tl = gsap.timeline({ defaults: { ease: "power2.inOut" }, });
                tl.set(".gradient-shadow", { opacity: 0, scale: .5 })
                tl.from(".content-wrapper", { opacity: 0, rotateX: -90, duration: 1 }, "=-.2")
                tl.from(".fade-in", { opacity: 0, stagger: 0.09, }, "=-.33");
                tl.to(".gradient-shadow", { opacity: 1, scale: 1, duration: 1.3 }, "=-1")
                tl.from("#memoji", { opacity: 0, y: -6, scale: .95, ease: "sine.inOut", duration: .5, }, "=-.6");
            },
            {
                revertOnUpdate: true,
            }
        );
    },
    useFormAnimation: (visible: boolean) => {
        return useGSAP(() => {
            if (visible) {
                gsap.set("html", { overflow: "hidden" });
                gsap.from(".form-wrapper ", {
                    opacity: 0,
                    scale: 1.05,
                    ease: "power2.out",
                    duration: 0.5,
                });
            }
            else gsap.set("html", { overflow: "visible" });
        }, {
            revertOnUpdate: true,
            dependencies: [visible]
        });
    },
    useAircraftsDetailsAnimation: (dependencies: unknown[]) => {
        useGSAP(
            () => {
                gsap.to("html", { overflow: "hidden" })
                const tl = gsap.timeline({
                    onComplete: () => { gsap.to("html", { overflow: "visible" }) },
                    defaults: { ease: "sine.inOut", },
                }
                );
                tl.from(".rotate", { opacity: 0, ease: "power2.inOut", rotateX: -90, duration: .7 })
                tl.from(".fade-in", { opacity: 0, duration: 0.6, stagger: 0.06 }, "=-.2");
                tl.from(".slide-up", { opacity: 0, y: 8, ease: "sine.inOut", duration: .3 }, "=-.6");
                tl.from("#aircraft-img", { y: 25, opacity: 0, duration: 1.2, ease: "circ.out" }, "=-.6");
                tl.from("#aircraft-shadow", { scale: 0.9, y: -10, opacity: 0, duration: 0.7, }, "=-1.2");
            }, {
            revertOnUpdate: true,
            dependencies: dependencies,
        }
        );
    },
    useMetricsDashboardAnimaion: (dependencies: unknown[]) => {
        return useGSAP(() => {
            const tl = gsap.timeline({ defaults: { ease: "sine.inOut", delay: 1.6, }, });
            tl.from(".metrics-dashboard", {
                opacity: 0,
                y: 25,
                ease: "power1.out",
                onStart: () => {
                    tl.from(
                        ".maxspeed-value",
                        {
                            textContent: 0,
                            duration: 1,
                            ease: "sine.inOut",
                            snap: { textContent: 1 },
                        },
                        "=-2"
                    );
                    tl.from(
                        ".metrics-number",
                        {
                            textContent: 0,
                            duration: 0.8,
                            ease: "sine.out",
                            snap: { textContent: 0.1 },
                            stagger: {
                                each: 0.15,
                            },
                        },
                        "=-2.7"
                    );
                },
            });
        }, {
            revertOnUpdate: true,
            dependencies: dependencies
        });
    },
    useHeaderAnimation: () => {
        useGSAP(() => {
            gsap.from("header", { scale: .92, duration: .5, opacity: 0, ease: "power2.out" });
        });
    }
}
export default animations;