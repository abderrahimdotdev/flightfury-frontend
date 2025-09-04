import { Link, NavLink } from "react-router";

export default function Header() {
  return (
    <header className="w-[96%] mt-4 mb-10 mx-auto py-2 rounded-full flex flex-row min-h-[60px] items-center grow max-w-[1680px] relative bg-[#ffffffee] shadow-md border-1 border-white z-10">
      <nav className="grow flex items-center" id="logo">
        <img
          src="/src/assets/images/logo.svg"
          className="w-10 ml-6"
          alt="logo"
        />
        <h1 className="flex flex-row items-center justify-start ml-2">
          <Link to={"/"}>
            <span className="font-extrabold text-3xl">FlightFury</span>
            <span className="text-base ml-1 ">&copy; Abderrahim</span>
          </Link>
        </h1>
        <ul className=" grow flex flex-row justify-center items-center space-x-4">
          {/* Active navigation links are styled in the main.css file*/}
          <li>
            <NavLink
              to={"/home"}
              className=" px-8 py-3 block rounded-full text-gray-800 font-semibold border-1 border-transparent hover:bg-white hover:shadow-md hover:border-gray-100 aria-current:bg-red"
              end
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"/gallery"}
              className="px-8 py-3 block rounded-full text-gray-800 font-semibold border-1 border-transparent hover:bg-white hover:shadow-md hover:border-gray-100"
              end
            >
              Gallery
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"/about"}
              className="px-8 py-3 block rounded-full text-gray-800 font-semibold border-1 border-transparent hover:bg-white hover:shadow-md hover:border-gray-100"
            >
              About
            </NavLink>
          </li>
        </ul>
      </nav>
      <div
        className="search-wrapper  
            bg-size-[100%] 
                  w-1/5 
                  relative
                   flex 
                   items-center 
                   justify-end
                   "
      >
        <svg
          className="w-6 h-6 text-gray-600 dark:text-gray-600 relative left-10"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.4"
            d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
          />
        </svg>

        <input
          type="text"
          className="w-8/9 pl-11 pr-5 py-3 rounded-3xl text-gray-600 outline-none border-1 border-stone-300 z-10 bg-[#ffffff88] font-medium "
          placeholder="Search..."
        />
      </div>
      <Link
        to={"about"}
        className="w-14 h-14 bg-[url('/src/assets/images/me.png')] bg-no-repeat bg-size-[75%_auto] bg-position-[center_center] rounded-full border-1 relative border-white ml-4 mr-4 cursor-pointer before:absolute before:w-full before:h-full before:bg-[radial-gradient(at_center_bottom,#F0F4EA,#FFB38E)] before:left-0 before:top-0 before:-z-10 before:rounded-full text-transparent -indent-96 overflow-hidden"
        aria-label="Profile"
      >About me</Link>
    </header>
  );
}
