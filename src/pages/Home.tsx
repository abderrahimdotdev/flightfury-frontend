import { useEffect, useState } from "react";
import { Link } from "react-router";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ArrowRight from "../assets/icons/arrow-right_icon.svg?react"
import api from "../scripts/api";
import animations from "../scripts/animations";
import type { SingleAircraft } from "../types/aircraft";

gsap.registerPlugin(useGSAP);

export default function () {

  const [aircrafts, setAircrafts] = useState<SingleAircraft[]>();
  
  useEffect(() => api.get("/aircrafts", (data) => setAircrafts(data._embedded.aircrafts), [{ name: "size", value: 4, }, { name: "sort", value: "id" }]), []);
  
  animations.useHomePageAnimation([aircrafts])

  const highlightItem: SingleAircraft = aircrafts?.at(0)!
  if(!highlightItem) return;

  return (
    <div className="w-[96%] max-w-[1440px] mx-auto flex h-[85%] items-center flex-row justify-center">
      <div className="mx-auto px-2 rounded-3xl flex flex-row w-full relative h-[90%] justify-between items-start">
        <div className="w-1/2 h-full max-h-190 min-w-[700px] border-3 bg-white border-white shadow-2xl rounded-3xl flex flex-col justify-end relative before:absolute before:h-5/8 before:w-full before:-top-0 before:left-0 before:bg-[linear-gradient(90deg,#EDDBC9,#ffffff99)] before:rounded-3xl after:absolute after:w-full after:h-1/3 after:bg-[linear-gradient(to_top,#ffffff_25%,transparent)] after:left-0 after:bottom-1/3 pop-up overflow-hidden">
          <span className="absolute left-3 top-3 rounded-full bg-white px-6 py-1.5 text-sm font-bold text-gray-700 uppercase shadow-xs fade-in">
            Top rated
          </span>
          <img
            src={`/src/assets/images/aircrafts/${highlightItem.icaoCode
              }.png`}
            alt={highlightItem.icaoCode}
            className="w-12/12 absolute -top-8 -right-12 h-auto"
            id="highlight-img"
          />
          <div
            className="flex flex-col bg-white h-3/8 items-start justify-start p-6 rounded-b-3xl space-y-5 z-10"
          >
            <em className="px-4 py-1  not-italic bg-[#E8DBCF] border-1 border-stone-800 text-stone-800 rounded-full font-medium fade-in">
              {highlightItem.manufacturer}
            </em>
            <h1 className="font-extrabold text-[2.6rem] gradient-text text-4xl/11 bg-clip-text bg-[linear-gradient(-90deg,#F89778,#987B5E)]  fade-in">
              {highlightItem.modelBADA}
            </h1>
            <p className="text-lg fade-in">
              The F-16C Fighting Falcon is a versatile, agile fighter with advanced avionics...
            </p>
            <Link
              to={`/gallery/${highlightItem.icaoCode}`}
              className="px-11 py-2.5 bg-[#c98068] text-white font-medium rounded-full text-xl flex self-end cursor-pointer fade-in"
            >
              View
              <ArrowRight className="w-[32px] h-[32px] text-white inline-block ml-2 -mr-3" />
            </Link>
          </div>
        </div>
        <div className="flex flex-col grow ml-10 max-w-[720px] h-full justify-start">
          <span className="inline-block w-fit pt-2 pb-1.5  px-5 font-semibold text-sm text-[hsl(28,25%,55%)] bg-[#ffffff] rounded-t-3xl relative before:absolute before:w-full before:h-full before:bg-white before:left-0 before:bottom-[-100%] slide-up">Recently added</span>
          <div className="w-full bg-white h-98 rounded-3xl pop-up relative overflow-hidden mb-4 flex flex-col items-center justify-center shadow-lg before:absolute before:w-full before:h-full before:right-0 before:bg-[linear-gradient(90deg,#EDDBC9,transparent_80%)] before:rounded-3xl before:-z-10 border-2 border-white">

            {aircrafts?.slice(1).map((item) => {
              return (
                <Link
                  to={`/gallery/${item.icaoCode}`}
                  className="flex flex-row items-center w-10/12 mx-auto justify-center mb-3 fade-in"
                  key={item.icaoCode}
                >
                  <img
                    src={`/src/assets/images/aircrafts/${item.icaoCode}.png`}
                    alt={item.icaoCode}
                    className="h-16 w-fit mx-auto"
                  />
                  <div className="flex flex-col items-start w-1/2 space-y-[4px]">
                    <strong className="font-bold text-lg">{item.icaoCode}</strong>
                    <span className="">{item.manufacturer}</span>
                    <span className="text-gray-500 text-sm">Max speed: {item.maxSpeed} km/h</span>
                    <span className="text-gray-500 text-sm">Number of engines: {item.numEngines}</span>
                  </div>
                </Link>
              );
            })}
          </div>
          <div
            className="w-full h-[40%] overflow-hidden bg-white rounded-3xl relative shadow-lg before:absolute before:w-full
            before:h-full before:bg-[url('/src/assets/images/blueprint.png')] before:bg-no-repeat before:bg-size-[100%_auto] before:bg-position-[right_top] before:opacity-60 border-1 border-white pop-up"
          >
            <h1 className="text-white w-full h-full bottom-0 p-8 flex flex-col items-start justify-end relative bg-[linear-gradient(to_top,#ffffff_20%,transparent))] rounded-b-3xl">
              <span className="gradient-text text-4xl/11 font-extrabold bg-clip-text bg-[linear-gradient(-90deg,#F89778,#987B5E)] max-w-3/4  fade-in">
                Find out more about your favourite jet.
              </span>
              <span className="absolute right-8 bg-[#c98068] rounded-full">
                <ArrowRight className="w-[48px] h-[48px] text-white" />
              </span>
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
}
