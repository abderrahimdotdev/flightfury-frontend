export default function () {
  return (
    <div className="flex flex-row mx-auto w-[96%] max-w-[1620px] justify-center p-28 space-x-10">
      <div className="p-24 bg-white shadow-md flex flex-col space-y-3">
        <h1 className="text-5xl font-black">Hello</h1>
        <p className="text-2xl">I'm Abderrahim, a full stack software engineer. 😊</p>
        <span className="text-xl">Let's connect:</span>
        <ul className="">
          <li>www.abderrahim.dev</li>
          <li><a href="https://github.com/abderrahimdotdev">Github</a></li>
          <li><a href="https://www.linkedin.com/in/abderrahimdotdev">LinkedIn</a></li>
        </ul>
      </div>

      <div className="max-w-[280px] flex flex-col justify-center relative after:absolute after:w-40 after:h-20 after:bg-[hsl(42,6%,50%)] after:rounded-full after:blur-xl after:-bottom-1/4 after:left-1/2 after:-translate-1/2 after:-z-10">
        <img src="/src/assets/images/me.png" alt="Abderrahim" className="" />
      </div>
    </div>
  );
}
