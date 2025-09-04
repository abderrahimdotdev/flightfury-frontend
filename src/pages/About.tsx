export default function () {
  return (
    <div className="flex flex-row mx-auto w-[96%] max-w-[1620px] justify-center p-28 space-x-20">
      <div className="p-24 bg-white shadow-md flex flex-col">
        <h1 className="text-5xl font-black mb-6">Hello</h1>
        <p className="text-2xl">I'm Abderrahim, a full stack software engineer. 😊</p>
        <span className="text-xl mt-6 mb-4">Let's connect:</span>
        <ul className="text-xl flex flex-col space-y-4 mb-10">
          <li>👉 <a href="https://github.com/abderrahimdotdev" className="font-bold" target="_blank">Github</a></li>
          <li>👉 <a href="https://www.linkedin.com/in/abderrahimdotdev" className="font-bold" target="_blank">LinkedIn</a></li>
        </ul>
        <a href="https://github.com/abderrahimdotdev" className="text-xl font-bold" target="_blank">👨🏻‍💻 www.abderrahim.dev</a>
      </div>
      <div className="max-w-[280px] flex flex-col justify-center relative after:absolute after:w-40 after:h-20 after:bg-[hsl(42,6%,50%)] after:rounded-full after:blur-xl after:bottom-8 after:left-1/2 after:-translate-x-1/2 after:-z-10">
        <img src="/src/assets/images/me.png" alt="Abderrahim" className="-mt-20" />
      </div>
    </div>
  );
}
