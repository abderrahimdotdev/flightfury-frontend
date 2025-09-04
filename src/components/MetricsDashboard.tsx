import { Progress } from "antd";
import Utils from "../scripts/Utils";
import { useEffect, useRef, useState } from "react";
import type { AircraftStats } from "../types";


export default function ({aircraft}) {
  const [stats, setStats] = useState<AircraftStats>({});
  const gaugeRef = useRef(null);

  useEffect(() => Utils.get(`localhost:8080/aircrafts/search/stats`, setStats), []);
  useEffect(() => updateGauge(aircraft?.maxSpeed || 0), [stats, aircraft]);

  function getGaugeColor(value: number) {
    const percent = Utils.getPercentValue(value, stats?.maxSpeed);
    if (percent < 25) return "#FF5F57"; // Low - Red
    else if (percent < 50) return "#F89778"; // Moderate to High - Orange
    else if (percent < 75) return "#FFCA5C"; // Low to Moderate - Yellow
    else return "#A3DC9A"; // High - Green
  }
  function updateGauge(value: number) {
    const canvas: HTMLCanvasElement = gaugeRef.current!;
    const gaugeColor = getGaugeColor(value);
    const ctx: CanvasRenderingContext2D = canvas.getContext("2d")!;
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
    ctx.strokeStyle = gaugeColor;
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
    ctx.stroke();
    canvas.previousSibling.style.backgroundImage = `radial-gradient(at center bottom,${gaugeColor},${
      gaugeColor + "33"
    })`;
  }

  return (
    <ul
      className="metrics flex flex-row w-11/12 space-x-0 py-0 relative justify-evenly
       mx-auto items-center max-w-[1440px] bg-[#ffffff] border-1 border-stone-100 rounded-full
       before:absolute before:left-0 before:top-0  before:w-full before:h-full 
       before:rounded-full before:-z-10 before:bg-[linear-gradient(90deg,rgba(127,122,250,1),rgba(159,51,145,1),rgba(253,29,29,1),rgba(252,176,69,1))]
       before:blur-xl before:opacity-66
       "
    >
      <li className="basis-1/6 flex flex-col justify-center  items-center text-4xl h-50 relative">
        <Progress
          type="dashboard"
          percent={Utils.getPercentValue(aircraft?.height, stats.maxHeight)}
          showInfo={false}
          steps={6}
          size={100}
          strokeWidth={8}
          strokeColor={"#CB9DF0"}
          trailColor="rgba(0, 0, 0, 0.07)"
          strokeLinecap="round"
        />
        <img
          src="/src/assets/images/icons/height_icon.svg"
          className="absolute w-15 left-1/2 -translate-1/2 top-15 z-10"
        />
        <span className="font-bold">
          {Utils.compactDimension(aircraft?.height || 0)} m
        </span>
        <span className="text-2xl">Height</span>
      </li>
      <li className="basis-1/6 flex flex-col justify-center items-center text-4xl relative">
        <Progress
          type="dashboard"
          percent={Utils.getPercentValue(aircraft?.length, stats.maxLength)}
          showInfo={false}
          steps={6}
          size={100}
          strokeWidth={8}
          strokeColor={"#F0C1E1"}
          trailColor="rgba(0, 0, 0, 0.07)"
          strokeLinecap="round"
        />
        <img
          src="/src/assets/images/icons/length_icon.svg"
          className="absolute w-15 left-1/2 -translate-1/2 top-15 z-10"
        />
        <span className="font-bold">
          {Utils.compactDimension(aircraft?.length || 0)} m
        </span>
        <span className="text-2xl">Length</span>
      </li>
      <li className="basis-1/6 flex flex-col justify-center w-[240px] h-[240px] items-center text-4xl relative rounded-full after:absolute after:w-full after:h-full after:bg-white after:z-0 after:scale-130 after:rounded-full">
        <div className="absolute w-full h-full blur-md rounded-full scale-135"></div>
        <canvas
          id="gauge"
          width={250}
          height={180}
          ref={gaugeRef}
          className="relative -top-10 z-10"
        ></canvas>
        <span className="basis-1/6 flex flex-col font-extrabold justify-center items-center text-4xl relative bottom-8 z-10">
          {aircraft?.maxSpeed} km/h
          <span className="text-2xl mt-1 font-normal">Max Speed</span>
        </span>
      </li>
      <li className="basis-1/6 flex flex-col text-center justify-center text-4xl relative">
        <Progress
          type="dashboard"
          percent={Utils.getPercentValue(aircraft?.wingspan, stats.maxWingspan)}
          showInfo={false}
          steps={6}
          size={100}
          strokeWidth={8}
          strokeColor={"#FDDBBB"}
          trailColor="rgba(0, 0, 0, 0.07)"
          strokeLinecap="round"
        />
        <img
          src="/src/assets/images/icons/wingspan_icon.svg"
          className="absolute w-15 left-1/2 -translate-1/2 top-15 z-10"
        />
        <span className="font-bold">
          {Utils.compactDimension(aircraft?.wingspan || 0)} m
        </span>
        <span className="text-2xl">Wingspan</span>
      </li>
      <li className="basis-1/6 flex flex-col justify-center items-center text-4xl relative">
        <Progress
          type="dashboard"
          percent={Utils.getPercentValue(aircraft?.weight, stats.maxWeight)}
          showInfo={false}
          steps={6}
          size={100}
          strokeWidth={8}
          strokeColor={"#B1C29E"}
          trailColor="rgba(0, 0, 0, 0.07)"
          strokeLinecap="round"
        />
        <img
          src="/src/assets/images/icons/weight_icon.svg"
          className="absolute w-15 left-1/2 -translate-1/2 top-15 z-10"
        />
        <span className="font-bold">
          {Utils.compactWeight(aircraft?.weight || 0)}
        </span>
        <span className="text-2xl">Weight</span>
        <div>
        </div>
      </li>
    </ul>
  );
}
