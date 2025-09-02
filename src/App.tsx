import { Outlet } from "react-router";
import Header from "./components/Header";

function App() {
  return (
    <div className="w-auto grow">
      <Header />
      <Outlet/>
    </div>
  );
}

export default App;
