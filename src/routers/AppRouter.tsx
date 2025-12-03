import { BrowserRouter, Routes, Route } from "react-router-dom";
import InicioPage from "../features/inicio/inicio";
import RedirigiendoPage from "../features/redirigiendo";
import { LoadingProvider } from "../contexts/LoadingContext";
import { PublicRoute } from "./PublicRoute";
import PrivateRoute from "./PrivateRoute";
import { LayoutProvider } from "../contexts/LayoutContext";
import Layout from "../features/welcome-layout/layout";
import WelcomePage from "../features/welcome-layout/welcome";
import WelcomeDos from "../features/welcome-layout/welcomedos";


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
                  <Route element={<Layout /> }>
                  <Route path="/redirigiendo" element={<RedirigiendoPage />} />
                  <Route path="/welcome" element={<WelcomePage />} />
                  <Route path="/welcomedos" element={ <WelcomeDos />} />
                  </Route>
                </Routes>
                </LayoutProvider>
              </PrivateRoute>
            } />
        </Routes>
      </LoadingProvider>
    </BrowserRouter>
  );
}

