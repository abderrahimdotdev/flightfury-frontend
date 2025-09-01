import { useParams } from "react-router";
import Header from "../components/Header";
import { useEffect, useRef, useState } from "react";
import Utils from "../scripts/Utils";
import { Progress } from "antd";

type AircraftProps = {
  readonly icaoCode: string | null;
};

type AircraftState = {
  icaoCode: string;
  manufacturer: string;
  modelFAA: string;
  modelBADA: string;
  physicalClassEngine: string;
  numEngines: number;
  length: number;
  height: number;
  wingspan: number;
  maxSpeed: number;
  weight: number;
  imageUrl: string;
  _links?: any[];
};

export default function () {

  const [aircraft, setAircraft] = useState<AircraftState>();
  const [stats, setStats] = useState({});
  const gaugeRef = useRef(null);
  const [dominantColor, setDominantColor] = useState("#ffffff00");
  const params = useParams();
  const icaoCode = params?.icaoCode;
  if(icaoCode == null) return;

  function getGaugeColor(value: number) {
    const percent = Utils.getPercentValue(value,stats?.maxSpeed);
    if (percent<25) return "#FF5F57"; // Low - Green
    else if (percent<50)
      return "#FFBF3A"; // Low to Moderate - Light Green
    else if (percent<75) return "#F57247"; // Moderate to High - Orange
    else return "#078D4A"; // High - Red
  }

  useEffect(() => Utils.fetch(`/aircrafts/search/by?icaoCode=${icaoCode}`, setAircraft), []);
  // console.log(icaoCode);
  useEffect(() => updateGauge(aircraft?.maxSpeed || 0), [dominantColor]);
  useEffect(
    () =>
      Utils.fetch(`/aircrafts/search/stats`, setStats),[]);

    
  function updateGauge(value: number) {
    const canvas = gaugeRef.current;
    const ctx = canvas.getContext("2d");
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 1.1;
    const radius = canvas.width / 2 - 16;
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw gauge background
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI, 2 * Math.PI);
    ctx.lineWidth = 25;
    ctx.strokeStyle = "#ddd";
    ctx.stroke();

    // Draw gauge value
    const startAngle = Math.PI;
    const endAngle = (value / (stats.maxSpeed * 1.25)) * Math.PI + startAngle;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, startAngle, endAngle);
    ctx.lineWidth = 24;
    ctx.strokeStyle = getGaugeColor(value);
    ctx.stroke();

    // Draw pointer
    const pointerLength = radius - 30;
    const pointerX = centerX + pointerLength * Math.cos(endAngle);
    const pointerY = centerY + pointerLength * Math.sin(endAngle);

    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(pointerX, pointerY);
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    // ctx.strokeStyle = "#233DBD";
    ctx.stroke();
    // canvas?.parentElement?.classList.add(`shadow-[${getGaugeColor(value)}]`);
  }
  return (
    <div className="w-auto grow">
        <Header />
      <h1 className="max-w-[1440px] mb-4 mx-auto font-light text-5xl text-center"><span className="font-bold">{aircraft?.icaoCode}</span> Showcase</h1>
      <div className="flex flex-row max-w-[1360px] h-1/2 mx-auto px-0 py-0 space-x-20 mb-6 items-center justify-evenly relative">
        {/* bg-white rounded-3xl shadow-2xl */}
        <div className=" grow p-12 1/2">
          {/* <h1 className="text-5xl font-medium mb-6">{aircraft?.icaoCode}</h1> */}
          <ul className="flex flex-col space-y-8">
            <li className="flex flex-col items-start">
              <span className="block grow font-medium text-sm uppercase mb-1 text-stone-400">
                Manufacturer:
              </span>
              <span className="text-2xl font-semibold">
                {aircraft?.manufacturer}
              </span>
            </li>
            <li className="flex flex-col items-start">
              <span className="block grow font-medium text-sm uppercase mb-1 text-stone-400">
                Model FAA (Federal Aviation Administration):
              </span>
              <span className="text-2xl font-semibold">{aircraft?.modelFAA}</span>
            </li>
            <li className="flex flex-col items-start">
              <span className="block grow font-medium text-sm uppercase mb-1 text-stone-400">
                Model BADA (Base of Aircraft Data):
              </span>
              <span className="text-2xl font-semibold">
                {aircraft?.modelBADA}
              </span>
            </li>
            <li className="flex flex-col items-start">
              <span className="block grow font-medium text-sm uppercase mb-1 text-stone-400">
                Physical Class Engine:
              </span>
              <span className="text-2xl font-semibold">
                {aircraft?.physicalClassEngine}
              </span>
            </li>
          </ul>
        </div>
        <div className="w-1/2 m-0">
          <img
            src={`/src/assets/images/aircrafts/${aircraft?.icaoCode}.png`}
            alt=""
            className="w-[600px] relative -top-10"
            onLoad={(e) =>
              setDominantColor(Utils.getDominantColorFromImage(e.target))
            }
          />
          {/* <div className={`h-[350px] w-[350px] absolute bottom-0 left-0 -z-10`} style={{backgroundColor:dominantColor}}></div> */}
          <div
            className={`h-[60px] w-[280px] absolute bottom-2/12 right-2/12 blur-2xl  -z-10 bg-[#1e1b28]`}
            // style={{ backgroundColor: dominantColor }}
          ></div>
        </div>
      </div>
      {/* <ul className="flex flex-row w-full space-x-4 py-2 justify-evenly mx-auto items-center max-w-[1440px] bg-[#ffffff33] backdrop-blur-md shadow-3xl rounded-3xl"></ul> */}
      <ul className="flex flex-row w-full space-x-4 py-0 justify-evenly mx-auto items-center max-w-[1440px] bg-[#ffffff] border-2 border-stone-200 rounded-full">
        <li className="basis-1/6 flex flex-col justify-center  items-center text-4xl h-50 relative">
        <Progress
            type="dashboard"
            percent={Utils.getPercentValue(aircraft?.height,stats.maxHeight)}
            showInfo={false}
            steps={6}
            size={100}
            strokeWidth={6}
            strokeColor={dominantColor}
            trailColor="rgba(0, 0, 0, 0.07)"
            strokeLinecap="round"
          />
          <img src="/src/assets/images/icons/height_icon.svg" className="absolute w-15 left-1/2 -translate-1/2 top-1/3 z-10"/>
        <span className="">{Utils.compactDimension(aircraft?.height || 0)} m</span>
        <span className="text-lg">Height</span>
          {/* <Progress
            // className="-rotate-90"
            className=""
            // steps={15}
            steps={12}
            percent={Utils.getPercentValue(aircraft?.height,stats.maxHeight)}
            trailColor="rgba(0, 0, 0, 0.07)"
            strokeWidth={10}
            showInfo={false}
          /> */}
           
        </li>
        <li className="basis-1/6 flex flex-col justify-center items-center text-4xl">
          {/* <Progress type="dashboard" percent={75} /> */}
          {/* <Progress
            type="dashboard"
            percent={Utils.getPercentValue(aircraft?.length,stats.maxLength)}
            showInfo={false}
            strokeLinecap="round"
            strokeColor={{
              "0%": "#87d068",
              "50%": "#ffe58f",
              "100%": dominantColor,
            }}
          /> */}
           <Progress
            type="dashboard"
            percent={Utils.getPercentValue(aircraft?.length,stats.maxLength)}
            showInfo={false}
            steps={6}
            strokeColor={dominantColor}
            trailColor="rgba(0, 0, 0, 0.07)"
            strokeLinecap="round"
          />
          <span>{Utils.compactDimension(aircraft?.length || 0)} m</span>
        <span className="text-lg">Length</span>
        </li>
        <li className="basis-1/6 flex flex-col justify-center w-[240px] h-[240px] items-center text-4xl relative before:absolute before:w-full before:h-full before:bg-[radial-gradient(at_center_bottom,#020053,#F64D9E)] before:blur-md before:rounded-full before:scale-135 rounded-full after:absolute after:w-full after:h-full after:bg-white after:z-0 after:scale-130 after:rounded-full">
          <canvas id="gauge" width={250} height={180} ref={gaugeRef} className="relative -top-10 z-10"></canvas>
          <span className="basis-1/6 flex flex-col font-extrabold justify-center items-center text-4xl relative bottom-2 z-10">
            {aircraft?.maxSpeed} km/h
            <span className="text-lg mt-2 font-normal">Max Speed</span>
          </span>
        </li>
        <li className="basis-1/6 flex flex-col text-center justify-center text-4xl relative">
          {/* <span className="flex flex-col justify-center items-center space-y-4"> */}
            {/* <Progress percent={Utils.getPercentValue(aircraft?.wingspan,stats.maxWingspan)} showInfo={false} /> */}
            {/* <Progress
            steps={8}
            percent={Utils.getPercentValue(aircraft?.wingspan,stats.maxWingspan)}
            trailColor="rgba(0, 0, 0, 0.06)"
            strokeWidth={10}
            showInfo={false}
            /> */}
           <Progress
            type="dashboard"
            percent={Utils.getPercentValue(aircraft?.wingspan,stats.maxWingspan)}
            showInfo={false}
            steps={6}
            strokeColor={dominantColor}
            trailColor="rgba(0, 0, 0, 0.07)"
            strokeLinecap="round"
            />
            <img src="/src/assets/images/icons/wingspan_icon.svg" className="absolute w-15 left-1/2 -translate-1/2 top-1/3 z-10"/>
            <span>{Utils.compactDimension(aircraft?.wingspan || 0)} m</span>
          <span className="text-lg">Wingspan</span>
          {/* </span> */}
        </li>
        <li className="basis-1/6 flex flex-col justify-center items-center text-4xl relative">
         <Progress
            type="dashboard"
            percent={Utils.getPercentValue(aircraft?.weight,stats.maxWeight)}
            showInfo={false}
            steps={6}
            strokeColor={dominantColor}
            trailColor="rgba(0, 0, 0, 0.07)"
            strokeLinecap="round"
            />
            <img src="/src/assets/images/icons/weight_icon.svg" className="absolute w-15 left-1/2 -translate-1/2 top-1/3 z-10"/>
          <span>{Utils.compactWeight(aircraft?.weight || 0)}</span>
          <span className="text-lg">Weight</span>
          <div>
            {/* <Progress
              percent={Utils.getPercentValue(aircraft?.weight,stats.maxWeight)}
              showInfo={false}
              percentPosition={{ align: "center", type: "inner" }}
              size={{ width: 220, height: 10 }}
            /> */}
          </div>
        </li>
      </ul>
    </div>
  );
}