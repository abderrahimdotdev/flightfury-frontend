import { Outlet } from "react-router";
import Header from "./components/Header";
import { useState } from "react";
import LoadingScreen from "./components/LoadingScreen";

function App() {
  const [showLoadingScreen, setShowLoadingScreen] = useState(true);
  return (
    <>
    {
      showLoadingScreen ? <LoadingScreen onDone={()=>setShowLoadingScreen(false)}/> : 
      <div
        className="w-auto grow">
        <Header />
        <Outlet />
      </div>
    }
    </>
  );
}

export default App;
