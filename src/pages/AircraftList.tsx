import { useEffect, useReducer, useRef, useState } from "react";
import Header from "../components/Header";
import Utils from "../scripts/Utils";
import { Link } from "react-router";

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
      <div className="w-auto grow">
        <Header />
        <h1 className="max-w-[1440px] my-2 mb-50 mx-auto font-bold text-6xl text-center">Gallery</h1>
        {/* <img
          src="/src/assets/images/decoration_line2.svg"
          className="w-4/7 my-0 mx-auto relative mb-35"
        /> */}
        {/* <ul className="flex flex-row space-x-0 justify-center py-0 px-0 items-center mx-auto relative after:absolute after:h-[200%] after:w-1/3 after:right-0 after:bg-[linear-gradient(to_left,#E3D7F2,transparent)]"> */}
        <ul className="flex flex-row space-x-0 justify-center py-0 px-0 items-center mx-auto relative">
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
                  className="absolute left-0 top-0 w-full h-full"
                >
                  <img
                    src={`/src/assets/images/aircrafts/${aircraft.icaoCode}.png`}
                    alt={aircraft.icaoCode}
                    // onLoad={(e) => setBorderColor(e.target)}
                    className="scale-[140%]"
                  />
                  <h1 className="absolute w-full h-1/4 bottom-0 flex items-center justify-start px-4 text-3xl font-light">
                    {aircraft.icaoCode}
                  </h1>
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
