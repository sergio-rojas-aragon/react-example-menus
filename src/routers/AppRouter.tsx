import { BrowserRouter, Routes, Route } from "react-router-dom";
import InicioPage from "../features/inicio/inicio";
import RedirigiendoPage from "../features/redirigiendo";
import { LoadingProvider } from "../contexts/LoadingContext";
import WelcomePage from "../features/welcome-layout/welcome";
import { PublicRoute } from "./PublicRoute";
import PrivateRoute from "./PrivateRoute";
import { LayoutProvider } from "../contexts/LayoutContext";


export default function AppRouter() {
  return (
    <BrowserRouter>
      <LoadingProvider>
        <Routes>
          <Route path="/login" element={ <InicioPage /> } />
          <Route path="/*"
            element={
              <PrivateRoute>
                <LayoutProvider>
                <Routes>
                  <Route path="/redirigiendo" element={<RedirigiendoPage />} />
                  <Route path="/welcome" element={<WelcomePage />} />
                </Routes>
                </LayoutProvider>
              </PrivateRoute>
            } />
        </Routes>
      </LoadingProvider>
    </BrowserRouter>
  );
}

