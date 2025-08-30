import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Agence = () => {
 
  gsap.registerPlugin(ScrollTrigger)

 const imgRef =  useRef(null)

 useGSAP(function(){
    gsap.to(imgRef.current,{
      scrollTrigger:{
        trigger: imgRef.current,
        markers: true,
        start: "top 25%",
        end: "top -145%",
        pin: true,
        scrub: true
      }
    });
 });

  return (
    <div>
      <div className="section1">
        <div ref={imgRef} className="absolute w-[15vw] h-[19vw] top-[12vw] left-[30vw]  bg-red-500 rounded-2xl">
          <img src="" alt="" />
        </div>
        <div className="relative font-[Lau-500]">
          <div className="mt-[56vh]  ">
            <h1 className="text-[20vw] text-center text-black  uppercase leading-[17vw]">
              Soixan7e <br />
              Douze
            </h1>
          </div>
          <div className="font-[Lau-500] pl-[38%] ">
            <p className="text-black text-6xl">
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              Notre curiosité nourrit notre créativité. On reste humbles et on
              dit non aux gros egos, même le vôtre. Une marque est vivante. Elle
              a des valeurs, une personnalité, une histoire. Si on oublie ça, on
              peut faire de bons chiffres à court terme, mais on la tue à long
              terme. C’est pour ça qu’on s’engage à donner de la perspective,
              pour bâtir des marques influentes.
            </p>
          </div>
        </div>
      </div>

      <div className="section2 h-screen"></div>
    </div>
  );
};

export default Agence;
