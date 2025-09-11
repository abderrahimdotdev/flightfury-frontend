import { useParams } from "react-router";
import { useEffect, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import MetricsDashboard from "../components/MetricsDashboard";
import api from "../scripts/api";
import animations from "../scripts/animations";
import type { SingleAircraft } from "../types/aircraft";
import type { Manufacturer } from "../types/manufacturer";

gsap.registerPlugin(useGSAP);

export default function () {
  const [aircraft, setAircraft] = useState<SingleAircraft>();
  const [manufacturer, setManufacturer] = useState<Manufacturer>();
  const params = useParams();
  const icaoCode = params?.icaoCode;

  useEffect(() => {api.get(`/aircrafts/search/by`,setAircraft,[{name:"icaoCode",value:String(icaoCode)}]);}, []);
  useEffect(() => {aircraft?.manufacturerId && api.get(`/manufacturers/${aircraft?.manufacturerId}`,setManufacturer);}, [aircraft]);
  animations.useAircraftsDetailsAnimation([manufacturer]);

  return (
    <>
      <div className="flex flex-row max-w-[1280px] mx-autospace-x-20 items-center justify-evenly relative w-[96%] mx-auto min-h-6/12 mt-9 mb-2">
        <div className=" grow py-10 pl-10 flex flex-row max-w-[53%] justify-between -z-10">
          <h1 className="max-w-[1440px] mx-auto font-light text-2xl text-center slide-up absolute left-20 px-6 pt-2 pb-2 rounded-t-3xl -top-2.5 -z-10 bg-[#0000000C] border-[#3023170F] border-2">
            <span className="font-extrabold">{aircraft?.icaoCode} </span>{" "}
            Specifications
          </h1>
          <ul className="flex flex-col space-y-6 px-9 py-10 w-full rounded-2xl shadow-xl rotate  border-2 border-white bg-[linear-gradient(90deg,#c0b1ae33,#ffffff88)]">
            <li className="flex flex-col items-start">
              <span className="fade-in block grow font-medium uppercase mb-1 text-gray-700">
                Model FAA (Federal Aviation Administration):
              </span>
              <span className="fade-in text-3xl font-bold">
                {aircraft?.modelFAA}
              </span>
            </li>
            <li className="flex flex-col items-start">
              <span className="fade-in block grow font-medium uppercase mb-1 text-gray-700">
                Model BADA (Base of Aircraft Data):
              </span>
              <span className="fade-in text-3xl font-bold">
                {aircraft?.modelBADA}
              </span>
            </li>
            <li className="flex flex-col items-start mb-8">
              <ul className="flex flex-row items-center w-full justify-between">
                <li className="">
                  <span className="fade-in block grow font-medium text-sm uppercase text-gray-700">
                    Physical Class Engine:
                  </span>
                  <span className="fade-in text-3xl font-bold">
                    {aircraft?.physicalClassEngine}
                  </span>
                </li>
                <li className="w-1/2">
                  <span className="fade-in block grow font-medium text-sm uppercase text-gray-700">
                    Number of Engines:
                  </span>
                  <span className="fade-in text-3xl font-bold">
                    {aircraft?.numEngines}
                  </span>
                </li>
              </ul>
            </li>
            <li className="items-center">
              <ul className="flex flex-col space-y-3">
                <li className="flex flex-row  items-center justify-start">
                  <span className="fade-in block grow font-medium text-md uppercase text-gray-700">
                    Manufacturer:
                  </span>
                  <span className="fade-in text-xl font-bold w-5/8">
                    {manufacturer?.name}
                  </span>
                </li>
                <li className="flex flex-row  items-center justify-start">
                  <span className="fade-in block grow font-medium text-md uppercase text-gray-700">
                    Headquarters:
                  </span>
                  <span className="fade-in text-xl font-bold w-5/8">
                    {manufacturer?.headquarters}
                  </span>
                </li>
                <li className="flex flex-row  items-center justify-start">
                  <span className="fade-in block grow font-medium text-md uppercase text-gray-700">
                    Founding year:
                  </span>
                  <span className="fade-in text-xl font-bold w-5/8">
                    {manufacturer?.foundingYear}
                  </span>
                </li>
              </ul>
            </li>
          </ul>
        </div>
        <div className="w-[40%]">
          <img
            src={`/src/assets/images/aircrafts/${aircraft?.icaoCode}.png`}
            alt=""
            className="w-[600px] relative -top-6"
            id="aircraft-img"
          />
          <div
            className="h-[60px] w-[280px] absolute bottom-2/12 right-1/12 blur-2xl -z-10 bg-[#5f5b54]"
            id="aircraft-shadow"
          ></div>
        </div>
      </div>
      <MetricsDashboard aircraft={aircraft!} />
    </>
  );
}
