"use client";

import Image from "next/image";
import floor from "../assets/floor.png";
import bridge from "../assets/bridge.png";
import star from "../assets/star.png";
import car from "../assets/car.png";
import sun from "../assets/sun.png";
import city from "../assets/city.png";
import projectName from "../assets/project-name.png";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

export default function Home() {
  const [background, setBackground] = useState(20);

  const parallaxRef = useRef(null);
  const floorRef = useRef(null);
  const bridgeRef = useRef(null);
  const sunRef = useRef(null);
  const starRef = useRef(null);
  const carRef = useRef(null);
  const pairRef = useRef(null);
  const cityRef = useRef(null);
  const projectNameRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.registerPlugin(ScrollTrigger);
      gsap.set(carRef.current, { x: "-65vw" });

      const mm = gsap.matchMedia();

      // ✅ Desktop / Default behavior (ของเดิมคุณ)
      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          defaults: { duration: 1 },
          scrollTrigger: {
            trigger: parallaxRef.current,
            start: "top top",
            end: "5000 bottom",
            scrub: true,
            pin: true,
            onUpdate: (self) =>
              setBackground(Math.ceil(self.progress * 100 + 20)),
          },
        });

        tl.to(floorRef.current, { y: "-=100" }, 0);
        tl.to(bridgeRef.current, { y: "+=15" }, 0.5);
        tl.to(sunRef.current, { y: "+=480" }, 0);
        tl.to(starRef.current, { y: "+=1000", opacity: 1 }, 0.5);
        tl.to(carRef.current, { x: "200vh" });
        tl.to(cityRef.current, { y: "-=70vh" }, 0.8);
        tl.to(projectNameRef.current, { opacity: 1 }, 1); 
      });

      // 📟 Tablet
      mm.add("(min-width: 768px) and (max-width: 1023px)", () => {
        const tl = gsap.timeline({
          defaults: { duration: 1 },
          scrollTrigger: {
            trigger: parallaxRef.current,
            start: "top top",
            end: "4500 bottom",
            scrub: true,
            pin: true,
            onUpdate: (self) =>
              setBackground(Math.ceil(self.progress * 100 + 20)),
            invalidateOnRefresh: true,
          },
        });
        tl.to(floorRef.current, { y: "-=90" }, 0);
        tl.to(bridgeRef.current, { y: "+=12" }, 0.5);
        tl.to(sunRef.current, { y: "+=440" }, 0);
        tl.to(starRef.current, { y: "+=1000", opacity: 1 }, 0.5);
        tl.to(carRef.current, { x: "160vw" });
        tl.to(cityRef.current, { y: "-=50vh" }, 0.8);
        tl.to(projectNameRef.current, { opacity: 1 }, 1); 
      });

      // ✅ Mobile only
      mm.add("(max-width: 767px)", () => {
        const tl = gsap.timeline({
          defaults: { duration: 1 },
          scrollTrigger: {
            trigger: parallaxRef.current,
            start: "top top",
            end: "4000 bottom", // ขยับระยะลงนิดเพื่อให้ sync
            scrub: true,
            pin: true,
            onUpdate: (self) =>
              setBackground(Math.ceil(self.progress * 100 + 20)),
            invalidateOnRefresh: true,
          },
        });

        tl.to(floorRef.current, { y: "-=80" }, 0);
        tl.to(bridgeRef.current, { y: "+=10" }, 0.5);
        tl.to(sunRef.current, { y: "+=400" }, 0);
        tl.to(starRef.current, { y: "+=1000", opacity: 1 }, 0.5);

        tl.to(carRef.current, { x: "120vw" }); // ✅ ลดจาก 200vh ให้รถวิ่งสุดจริง
        tl.to(cityRef.current, { y: "-=48vh" }, 0.8); // ✅ จาก 60 ลดลง ~ครึ่ง
        tl.to(projectNameRef.current, { opacity: 1 }, 1); 
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div
        className="relative h-[110vh] w-full z-0 overflow-hidden"
        ref={parallaxRef}
        style={{
          background: `linear-gradient(#f960eb, #ff854d ${background}%, #fff41f )`,
        }}
      >
        <Image
          src={projectName}
          ref={projectNameRef}
          alt="projectName"
          className="absolute transform -translate-x-1/2 -translate-y-1/2 object-contain  left-[50%] top-[50%] z-100 h-[50vh] opacity-0"
        />
        <div
          ref={pairRef}
          className="absolute bottom-0 left-0 w-full h-[75vh] z-10"
        >
          <div
            ref={carRef}
            className="absolute bottom-0 left-0 w-full h-[200px] z-50"
          >
            <Image
              src={car}
              alt="car"
              fill
              className="object-contain "
              sizes="100vw"
              priority
            />
          </div>

          <Image
            src={bridge}
            alt="bridge"
            ref={bridgeRef}
            className="absolute w-full z-20 top-15 h-[20vh] object-cover"
          />

          <Image
            src={city}
            alt="city"
            ref={cityRef}
            className="absolute w-full top-[50vh] object-cover"
          />

          <Image
            src={floor}
            alt="floor"
            ref={floorRef}
            className="absolute left-0 bottom-[-50vh] z-30 w-full h-screen object-cover object-top"
          />
        </div>

        <Image
          src={sun}
          ref={sunRef}
          alt="sun"
          className="absolute transform -translate-x-1/2 -translate-y-1/2 z-0 object-cover top-[20%] left-[50%] "
        />
        <Image
          src={star}
          ref={starRef}
          alt="star"
          className="absolute opacity-0 top-[-1000px]"
        />
      </div>
    </>
  );
}
