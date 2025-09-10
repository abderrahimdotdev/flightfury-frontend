import { Progress } from "antd";
import { useEffect, useRef, useState } from "react";
import type { AircraftStats, SingleAircraft } from "../types";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import WeightIcon from "../assets/icons/weight_icon.svg?react"
import LengthIcon from "../assets/icons/length_icon.svg?react"
import HeightIcon from "../assets/icons/height_icon.svg?react"
import WingspanIcon from "../assets/icons/wingspan_icon.svg?react"
import api from "../scripts/api";
import utils from "../scripts/utils";
import animations from "../scripts/animations";

type MetricsDashboardProps = {
  aircraft:SingleAircraft,
}

type GaugeGeometricsProps = {
  centerX:number,
  centerY:number,
  radius:number,
  startAngle: number,
  endAngle: number,
  color:string
}

export default function ({ aircraft }:MetricsDashboardProps) {
  const [stats, setStats] = useState<AircraftStats>({});
  const gaugeRef = useRef(null);
  const gaugeGeometrics:GaugeGeometricsProps = {
    centerX: gaugeRef.current?.width / 2,
    centerY: gaugeRef.current?.height / 1.1,
    radius: gaugeRef.current?.width / 2 - 16,
    startAngle: Math.PI,
    endAngle:
      (aircraft?.maxSpeed / (stats?.maxSpeed * 1.25)) * Math.PI + Math.PI,
    color: getGaugeColor(aircraft?.maxSpeed || 0),
  };

  useEffect(() => api.get(`/aircrafts/search/stats`, setStats), []);

  animations.useMetricsDashboardAnimaion([gaugeRef])

  useGSAP(() => {
    gsap.ticker.add(updateGauge);
    gsap.from(gaugeGeometrics, {
      delay: 1.2,
      duration: 1.5,
      ease: "sine.inOut",
      endAngle: Math.PI,
      onComplete: () => {
        gsap.ticker.remove(updateGauge);
      },
    });
  }, [gaugeGeometrics, gaugeRef]);

  useEffect(()=>{
    return () => gsap.ticker.remove(updateGauge)
  });

  function drawValue() {
    const canvas = gaugeRef.current;
    const ctx = canvas?.getContext("2d");

    ctx.beginPath();
    ctx.arc(
      gaugeGeometrics.centerX,
      gaugeGeometrics.centerY,
      gaugeGeometrics.radius,
      gaugeGeometrics.startAngle,
      gaugeGeometrics.endAngle
    );
    ctx.lineWidth = 24;
    ctx.strokeStyle = gaugeGeometrics.color;
    ctx.stroke();

    canvas.previousSibling.style.backgroundImage = `radial-gradient(at center bottom,${gaugeGeometrics.color
      },${gaugeGeometrics.color + "33"})`;
  }

  function drawPointer() {
    const ctx = gaugeRef.current?.getContext("2d");
    const pointerLength = gaugeGeometrics.radius - 30;
    const pointerX =
      gaugeGeometrics.centerX +
      pointerLength * Math.cos(gaugeGeometrics.endAngle);
    const pointerY =
      gaugeGeometrics.centerY +
      pointerLength * Math.sin(gaugeGeometrics.endAngle);
    ctx.beginPath();
    ctx.moveTo(gaugeGeometrics.centerX, gaugeGeometrics.centerY);
    ctx.lineTo(pointerX, pointerY);
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.stroke();
  }
  function drawGaugeBackground() {
    const ctx = gaugeRef.current?.getContext("2d");
    ctx.beginPath();
    ctx.arc(
      gaugeGeometrics.centerX,
      gaugeGeometrics.centerY,
      gaugeGeometrics.radius,
      Math.PI,
      2 * Math.PI
    );
    ctx.lineWidth = 25;
    ctx.strokeStyle = "#EFE8E7";
    ctx.stroke();
  }

  function getGaugeColor(value: number) {
    const percent = utils.toApproximatePercent(value, stats?.maxSpeed);
    if (percent < 25) return "#FF5F57";
    else if (percent < 50) return "#F89778";
    else if (percent < 75) return "#FFCA5C";
    else return "#A3DC9A";
  }
  function updateGauge() {
    const canvas: HTMLCanvasElement = gaugeRef.current!;
    const ctx: CanvasRenderingContext2D = canvas.getContext("2d")!;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawGaugeBackground();
    drawValue();
    drawPointer();
  }

  return (
    <div className="metrics-dashboard">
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
            percent={utils.toApproximatePercent(aircraft?.height, stats.maxHeight)}
            showInfo={false}
            steps={6}
            size={90}
            strokeWidth={8}
            strokeColor={"#CB9DF0"}
            trailColor="rgba(0, 0, 0, 0.07)"
            strokeLinecap="round"
          />
          <HeightIcon className="absolute w-14 left-1/2 -translate-1/2 top-15 z-10" />
          <span className="font-bold">
            <span className="metrics-number">
              {aircraft?.height || 0}
            </span>{" "}
            m
          </span>
          <span className="text-2xl font-medium text-gray-600">Height</span>
        </li>
        <li className="basis-1/6 flex flex-col justify-center items-center text-4xl relative">
          <Progress
            type="dashboard"
            percent={utils.toApproximatePercent(aircraft?.length, stats.maxLength)}
            showInfo={false}
            steps={6}
            size={90}
            strokeWidth={8}
            strokeColor={"#F0C1E1"}
            trailColor="rgba(0, 0, 0, 0.07)"
            strokeLinecap="round"
          />
          <LengthIcon className="absolute w-14 left-1/2 -translate-x-1/2 -top-1 z-10" />
          <span className="font-bold">
            <span className="metrics-number">
              {aircraft?.length || 0}
            </span>{" "}
            m
          </span>
          <span className="text-2xl font-medium text-gray-600">Length</span>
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
            <div>
              <span className="maxspeed-value">{aircraft?.maxSpeed}</span> km/h
            </div>
            <span className="text-2xl mt-1 font-medium text-gray-600">Max Speed</span>
          </span>
        </li>
        <li className="basis-1/6 flex flex-col text-center justify-center text-4xl relative">
          <Progress
            type="dashboard"
            percent={utils.toApproximatePercent(
              aircraft?.wingspan,
              stats.maxWingspan
            )}
            showInfo={false}
            steps={6}
            size={90}
            strokeWidth={8}
            strokeColor={"#FDDBBB"}
            trailColor="rgba(0, 0, 0, 0.07)"
            strokeLinecap="round"
          />
          <WingspanIcon className="absolute w-14 left-1/2 -translate-x-1/2 -top-1 z-10" />
          <span className="font-bold">
            <span className="metrics-number">
              {aircraft?.wingspan || 0}
            </span>{" "}
            m
          </span>
          <span className="text-2xl font-medium text-gray-600">Wingspan</span>
        </li>
        <li className="basis-1/6 flex flex-col justify-center items-center text-4xl relative">
          <Progress
            type="dashboard"
            percent={utils.toApproximatePercent(aircraft?.weight, stats.maxWeight)}
            showInfo={false}
            steps={6}
            size={90}
            strokeWidth={8}
            strokeColor={"#B1C29E"}
            trailColor="rgba(0, 0, 0, 0.07)"
            strokeLinecap="round"
          />
          <WeightIcon className="absolute w-14 left-1/2 -translate-x-1/2 -top-1 z-10" />
          {/* <WingspanIcon className="absolute w-14 left-1/2 -translate-x-1/2 -top-1 z-10"/> */}
          <span className="font-bold">
            <span className="metrics-number">
              {utils.kgToTon(aircraft?.weight || 0)}
            </span>{" "}
            t
          </span>
          <span className="text-2xl font-medium text-gray-600">Weight</span>
          <div></div>
        </li>
      </ul>
    </div>
  );
}
