import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { BrowserRouter, Route, Routes } from "react-router";
// import Home from "./pages/Home.tsx";
import AircraftDetails from "./pages/AircraftDetails.tsx";
import Sidebar from "./components/Sidebar.tsx";
import AircraftList from "./pages/AircraftList.tsx";
import AddAircraft from "./pages/AddAircraft.tsx";

createRoot(document.getElementById("app")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/">
          <Route index={true} element={<App />} />
          <Route path="/aircrafts">
            <Route index={true} element={<AircraftList />} />
            <Route
              path=":icaoCode"
              index={true}
              element={<AircraftDetails />}
            />
            <Route path="add" element={<AddAircraft />} />
          </Route>

          <Route path="*" element={<Sidebar />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
