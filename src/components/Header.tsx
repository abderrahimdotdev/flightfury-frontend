
export default function Header(){
    return(
        <header className="bg-[#6E8649] w-auto h-[7%] flex flex-row min-h-[60px] items-center grow">
            <nav className="bg-slate-50 grow">
                <ul>
                    <li>a</li>
                    <li>b</li>
                </ul>
            </nav>
            <div className="search-wrapper 
            bg-[url('/src/assets/images/military_bg1.jpeg')] 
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
                <input type="text" className="w-8/9 p-3 rounded-3xl text-white border-none outline-none ring-1 z-10 " placeholder="Search..."/>
            </div>
        </header>
    );
}