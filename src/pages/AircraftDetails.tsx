import { useParams } from "react-router";
import { useEffect, useState } from "react";
import Utils from "../scripts/Utils";
import MetricsDashboard from "../components/MetricsDashboard";
import type { SingleAircraft, Manufacturer } from "../types";

export default function () {
  const [aircraft, setAircraft] = useState<SingleAircraft>({});
  const [manufacturer, setManufacturer] = useState<Manufacturer>({});
  const params = useParams();
  const icaoCode = params?.icaoCode;

  useEffect(() => {
    Utils.get(
      `localhost:8080/aircrafts/search/by?icaoCode=${icaoCode}`,
      setAircraft
    );
  }, []);
  useEffect(() => {
    if (aircraft.manufacturerId)
      Utils.get(
        `localhost:8081/manufacturers/${aircraft.manufacturerId}`,
        setManufacturer
      );
  }, [aircraft]);


  return (
    <>
      <h1 className="max-w-[1440px] mb-0 mx-auto font-extralight text-4xl text-center">
        <span className="font-extrabold">{aircraft?.icaoCode} </span>{" "}
        Specifications
      </h1>
      <div className="flex flex-row max-w-[1280px] mx-auto px-0 py-0 space-x-20 mb-0 items-center justify-evenly relative w-[96%]">
        <div className=" grow py-10 pl-10 flex flex-row max-w-1/2 justify-between -z-10 ">
          <ul className="flex flex-col space-y-6 pl-4">
            <li className="flex flex-col items-start">
              <span className="block grow font-normal text-md uppercase mb-1 text-gray-700">
                Model FAA (Federal Aviation Administration):
              </span>
              <span className="text-4xl font-bold">{aircraft?.modelFAA}</span>
            </li>
            <li className="flex flex-col items-start">
              <span className="block grow font-normal text-md uppercase mb-1 text-gray-700">
                Model BADA (Base of Aircraft Data):
              </span>
              <span className="text-4xl font-bold">{aircraft?.modelBADA}</span>
            </li>
            <li className="flex flex-col items-start mb-3">
              <ul>
                <li className="mb-2">
                  <span className="block grow font-normal text-sm uppercase text-gray-700">
                    Physical Class Engine:
                  </span>
                  <span className="text-3xl font-bold">
                    {aircraft?.physicalClassEngine}
                  </span>
                </li>

                <li className="flex flex-row items-center justify-center">
                  <span className="block grow font-normal text-md uppercase text-gray-700">
                    Number of Engines:
                  </span>
                  <span className="text-xl/8 font-bold w-8.5 h-8.5 text-center bg-[#00000014] rounded-full ml-4 ">
                    {aircraft?.numEngines}
                  </span>
                </li>
              </ul>
            </li>

            <li>
              <ul className="flex flex-row justify-around items-start space-x-8 w-full border-t-1 pt-4 border-t-[#ad9985]">
                <li className="flex flex-col items-start">
                  <span className="block grow font-normal text-md uppercase mb-1 text-gray-700">
                    Manufacturer:
                  </span>
                  <span className="text-lg font-bold">
                    {manufacturer?.name}
                  </span>
                </li>
                <li className="flex flex-col items-start basis-1/3 min-w-48">
                  <span className="block grow font-normal text-md uppercase mb-1 text-gray-700">
                    Headquarters:
                  </span>
                  <span className="text-lg font-bold">
                    {manufacturer?.headquarters}
                  </span>
                </li>
                <li className="flex flex-col items-start basis-1/3">
                  <span className="block grow font-normal text-md uppercase mb-1 text-gray-700">
                    Founding year:
                  </span>
                  <span className="text-lg font-bold">
                    {manufacturer?.foundingYear}
                  </span>
                </li>
              </ul>
            </li>
          </ul>
        </div>
        <div className="w-[40%] m-0">
          <img
            src={`/src/assets/images/aircrafts/${aircraft?.icaoCode}.png`}
            alt=""
            className="w-[600px] relative -top-6"/>
          <div
            className={`h-[60px] w-[280px] absolute bottom-2/12 right-1/12 blur-2xl -z-10 bg-[hsl(42,6%,40%)]`}
          ></div>
        </div>
      </div>
      <MetricsDashboard aircraft={aircraft} />
    </>
  );
}
