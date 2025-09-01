import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { BrowserRouter, Route, Routes } from "react-router";
import AircraftDetails from "./pages/AircraftDetails.tsx";
import AircraftList from "./pages/AircraftList.tsx";
import AddAircraft from "./pages/AddAircraft.tsx";
import NotFound from "./pages/NotFound.tsx";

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

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
