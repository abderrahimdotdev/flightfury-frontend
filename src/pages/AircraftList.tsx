import { useEffect, useReducer, useRef, useState } from "react";
import Header from "../components/Header";
import Utils from "../scripts/Utils";
import { Link } from "react-router";
import Sidebar from "../components/Sidebar";

export default function () {
  const [aircrafts, setAircrafts] = useState({});

  function setBorderColor(img: HTMLImageElement) {
    const dominantColor = Utils.getDominantColorFromImage(img);
    img.parentElement.style.borderColor = dominantColor;
    img.nextSibling.style.backgroundColor = dominantColor;
  }

  //   useEffect(() => Utils.fetch("/aircrafts?page=0&size=5", setAircrafts), []);
  useEffect(
    () => Utils.fetch("/aircrafts?page=0&size=5&sort=id", setAircrafts),
    []
  );

  return (
    <>
      {/* <Sidebar /> */}
      {/* <div className="bg-[linear-gradient(135deg,#e3a6ae,#425C3C)] absolute w-full h-full left-0 top-0 -z-10 rounded-b-full"></div> */}
      <div className="w-auto grow">
        <Header />
        <h1 className="max-w-[1440px] my-2 mb-40 mx-auto font-bold text-6xl text-center">Gallery</h1>
        {/* <img
          src="/src/assets/images/decoration_line2.svg"
          className="w-4/7 my-0 mx-auto relative mb-35"
        /> */}
        {/* <ul className="flex flex-row space-x-0 justify-center py-0 px-0 items-center mx-auto relative after:absolute after:h-[200%] after:w-1/3 after:right-0 after:bg-[linear-gradient(to_left,#E3D7F2,transparent)]"> */}
        <ul className="flex flex-row space-x-0 justify-center py-0 px-0 items-center mx-auto relative bg-white max-w-3/4 min-w-[1440px]">
          {aircrafts?._embedded?.aircrafts.map((aircraft, index) => {
            //   console.log(index);
            let scale = "scale-50";
            if (index == 1 || index == 3) scale = "scale-75";
            else if (index == 2) scale = "scale-150 mx-45";
            return (
              <li
                // className={`h-[480px] aspect-[3/4] relative before:absolute before:left-0 before:w-full before:h-full before:-z-10  border-1 p-4 ${scale} shadow-2xl bg-amber-200`}
                // className={`h-[280px] aspect-[3/4] relative p-4 ${scale} shadow-2xl m-0 bg-[url('/src/assets/images/bg_abstract.jpg')]`}
                className={`h-[280px] aspect-[3/4] relative p-4 ${scale} shadow-2xl m-0`}
                key={aircraft.icaoCode}
              >
                <Link
                  to={`${aircraft.icaoCode}`}
                  className="absolute left-0 top-0 w-full h-full bg-[white] rounded-md
                  before:bg-size-[auto_100%]
                  before:rounded-md
                  before:bg-[#425C3C]
                  before:bg-no-repeat
                  before:absolute
                  before:w-full
                  before:h-full
                  before:left-0
                  before:-z-10
                  before:scale-105
                  before:backdrop-blur-2xl"
                >
                  <img
                    src={`/src/assets/images/aircrafts/${aircraft.icaoCode}.png`}
                    alt={aircraft.icaoCode}
                    // onLoad={(e) => setBorderColor(e.target)}
                    className="scale-[130%] "
                  />
                  <div className="absolute h-1/3 w-full bottom-0 bg-[#425C3C] p-3 flex 
                  flex-col justify-center items-start space-y-2 text-white
                  
                  ">
                  <h1 className="">
                    {aircraft.icaoCode}
                  </h1>
                  <strong className="text-xs">
                    {aircraft.manufacturer}
                  </strong>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
        {/* <img
          src="/src/assets/images/decoration_line2.svg"
          className="w-1/2 mx-auto relative -bottom-35 rotate-180"
        /> */}
        {/* <div className="w-40 h-40 rounded-full overflow-hidden mx-auto hue-rotate-60 bg-amber-200">
        <img src="/src/assets/images/radar2.gif" className="w-full scale-125"/>
        </div> */}
      </div>
    </>
  );
}
