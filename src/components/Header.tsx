import { Link } from "react-router";

export default function Header(){
    return(
        <header className="w-auto py-2 flex flex-row min-h-[60px] items-center grow">
            <nav className="grow">
                <h1 className="flex flex-row items-baseline justify-start ml-12"><Link to={"/aircrafts"} > <span className="font-extrabold mr text-3xl">AeroSpear</span><span className="text-xl ml-2 ">&copy; Abderrahim</span></Link></h1>
                {/* <ul>
                    <li>a</li>
                    <li>b</li>
                </ul> */}
            </nav>
            {/* bg-[url('/src/assets/images/military_bg1.jpeg')]  */}
            <div className="search-wrapper  
            bg-size-[100%] 
            before:absolute
              before:backdrop-blur-sm
                before:left-0 
                before:right-0
                 before:top-0 
                 before:bottom-0 
                 h-full
                  w-1/5 
                  min-w-[420px] 
                  relative
                   flex 
                   items-center 
                   justify-center">
                <input type="text" className="w-8/9 p-3 rounded-3xl text-gray-600 border-none outline-none ring-1 z-10 " placeholder="Search..."/>
            </div>
            {/* <button className="w-14 h-14 rounded-full ring-1 shadow-xl shadow-[#00ff00] ml-1.5 mr-4 cursor-pointer" aria-label="Profile"></button> */}
            <button className="w-14 h-14 bg-[url('/src/assets/images/me.png')] bg-size-[100%_auto] bg-position-[center_center] rounded-full ring-1 ring-[#aaaaaa] ml-1.5 mr-4 cursor-pointer" aria-label="Profile"></button>
        </header>
    );
}