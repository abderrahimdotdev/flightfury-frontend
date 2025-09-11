import { useCallback, useEffect, useRef, useState } from "react";
import AircraftsGridView from "../components/AircraftsGridView";
import AddAircraftForm from "../components/AddAircraftForm";
import SortingIcon from "../assets/icons/sorting_icon.svg?react"
import ChevronDownIcon from "../assets/icons/chevron-down_icon.svg?react"
import FilterIcon from "../assets/icons/filter_icon.svg?react"
import PlusIcon from "../assets/icons/plus_icon.svg?react"
import ChevronLeft from "../assets/icons/chevron-left_icon.svg?react"
import ChevronRight from "../assets/icons/chevron-right_icon.svg?react"
import api from "../scripts/api";
import type { AircraftsList } from "../types/aircraft";
import gsap from "gsap";

export default function () {
  const [aircrafts, setAircrafts] = useState<AircraftsList>();
  const [currentPage, setCurrentPage] = useState<number>(0);
  const totalPages = aircrafts?.page?.totalPages;
  const totalElements = aircrafts?.page?.totalElements;
  const visibleElements = aircrafts?._embedded.aircrafts.length;
  const [createFormVisibility, setCreateFormVisibility] = useState(false);

  const [numberOfElements, setNumberOfElements] = useState(10);

  const [sortBy, setSortBy] = useState("id");
  const sortMenu = useRef(null);
  let isSortMenuVisible = false;

  useEffect(
    () => api.get("/aircrafts",
      setAircrafts, [
      { name: "page", value: currentPage },
      { name: "size", value: numberOfElements },
      { name: "sort", value: sortBy }
    ]),
    [currentPage, sortBy, numberOfElements]);

  useEffect(() => {
    gsap.set(sortMenu.current, { opacity: 0, display: "none" })
  }, [sortBy])

  const toggleSortMenu = (show: boolean) => {
    const animationConfig = {
      duration: .4,
      ease: "power3.out"
    };
    if (show) {
      gsap.to(sortMenu.current, {
        onStart: () => {
          gsap.set(sortMenu.current, { display: "flex" })
        },
        onComplete: () => {
          isSortMenuVisible = true;
        },
        ...animationConfig,
        opacity: 1
      })
    }
    else {
      gsap.to(sortMenu.current,
        {
          opacity: 0,
          display: "none",
          ...animationConfig,
          onComplete: () => {
            isSortMenuVisible = false;
          }
        });
    }
  }

  const handlePagination = useCallback((pageNumber: number) => {
    if (pageNumber < 0 || pageNumber >= totalPages!) return;
    else setCurrentPage(pageNumber);
  }, [aircrafts]);

  return (
    <>
      <AddAircraftForm visible={createFormVisibility} onShow={() => setCreateFormVisibility(false)} />
      <div className="max-w-[1680px] mb-4 mx-auto flex flex-row w-[96%] items-center justify-between px-4">
        <h1 className="font-bold text-4xl text-center">Gallery</h1>
        <div className="flex">
          <div className="text-sm/7 relative">
            <SortingIcon className="w-[24px] h-[24px] text-gray-800 inline-block" />
            <span className="text-base align-middle">Sort by : </span>
            <button className="font-semibold cursor-pointer pl-5 pr-3 py-1 rounded-3xl bg-[#ffffffaa] border-1 border-white text-stone-800 align-middle  shadow-sm active:bg-[#F9EFE7]" onClick={() => toggleSortMenu(!isSortMenuVisible)}>
              ICAO Code
              <ChevronDownIcon className="w-[24px] h-[24px] inline-block" />
            </button>
            <div className="bg-[#ffffffaa] backdrop-blur-xl p-4 flex flex-col rounded-3xl absolute w-full z-50 shadow-2xl top-10" ref={sortMenu}>
              <button className="block w-full text-left py-2 px-6 rounded-3xl hover:bg-white cursor-pointer font-medium" onClick={() => setSortBy("length")}>Length</button>
              <button className="block w-full text-left py-2 px-6 rounded-3xl hover:bg-white cursor-pointer font-medium" onClick={() => setSortBy("maxSpeed")}>Max Speed</button>
              <button className="block w-full text-left py-2 px-6 rounded-3xl hover:bg-white cursor-pointer font-medium" onClick={() => setSortBy("icaoCode")}>ICAO Code</button>
              <button className="block w-full text-left py-2 px-6 rounded-3xl hover:bg-white cursor-pointer font-medium" onClick={() => setSortBy("weight")}>Weight</button>
            </div>
          </div>
          <div className="ml-2">
            <button className="font-semibold text-sm/7 cursor-pointer py-1 pl-3 pr-4.5 rounded-3xl bg-[#ffffffaa] border-1 border-white text-stone-800 align-middle shadow-sm active:bg-[#F9EFE7]">
              <FilterIcon className="w-[24px] h-[24px] inline-block mr-0.5 -mt-0.5" />
              Filter
            </button>
          </div>
          <div className="ml-2">
            <button className="font-semibold text-sm/7 cursor-pointer py-1 pl-3 pr-4.5 rounded-3xl bg-[#ffffffaa] border-1 border-white text-stone-800 align-middle shadow-sm active:bg-[#F9EFE7]" onClick={() => {
              toggleSortMenu(false);
              setCreateFormVisibility(true);
            }}>
              <PlusIcon className="w-[24px] h-[24px] inline-block -mt-0.5" />
              New
            </button>
          </div>
        </div>
      </div>
      <div
        style={{ minHeight: visibleElements! <= 5 ? "auto" : "68%" }}>
        <AircraftsGridView aircrafts={aircrafts?._embedded?.aircrafts!} />
      </div>
      <ul className="flex flex-row w-[95%] max-w-[1680px] mx-auto px-6 py-3 justify-between space-x-8 rounded-full bg-[#3023171C] items-center border-2 border-white backdrop-blur-2xl shadow-sm">
        <li>
          <span>Total aircrafts: {totalElements}</span>
        </li>
        <li>
          Page: {currentPage + 1} / {totalPages}{" "}
        </li>
        <li className="flex flex-row justify-between items-center text-stone-800  font-medium space-x-4">
          <span>Show:</span>
          <select onChange={(e) => setNumberOfElements(Number(e.target.value))} defaultValue={numberOfElements} className="bg-[#ffffffaa] px-2 py-1 rounded-full">
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={15}>15</option>
            <option value={20}>20</option>
            <option value={30}>30</option>
          </select>
          <button
            className="font-semibold cursor-pointer bg-[#ffffffaa] border-1 border-white text-stone-800 shadow-sm p-1 pr-4 rounded-full active:bg-[#F9EFE7] disabled:bg-[#ffffff33] disabled:text-[#00000044] disabled:border-transparent disabled:cursor-not-allowed"
            onClick={() => handlePagination(currentPage - 1)}
            disabled={currentPage == 0}
          >
            <ChevronLeft className="w-[28px] h-[28px] inline-block align-middle" />
            Previous
          </button>
          <button
            className="font-semibold cursor-pointer bg-[#ffffffaa] border-1 border-white text-stone-800 shadow-sm p-1 pl-4 rounded-full active:bg-[#F9EFE7] disabled:bg-[#ffffff33] disabled:text-[#00000044] disabled:border-transparent disabled:cursor-not-allowed"
            onClick={() => handlePagination(currentPage + 1)}
            disabled={currentPage + 1 == totalPages!}
          >
            Next
            <ChevronRight className="w-[28px] h-[28px] inline-block align-middle" />
          </button>
        </li>
      </ul>
    </>
  );
}
