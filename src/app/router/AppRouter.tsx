import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LoadingProvider } from "../providers/LoadingContext";
import LoginPage from "../../modules/auth/pages/LoginPage";
import HomePage from "../../modules/home/pages/homepage";
import PrivateRoute from "./PrivateRoute";
import { LayoutProvider } from "../providers/LayoutContext";
import Layout from "../layout/layout";
import WelcomePage from "../../features/welcome/welcome";
import WelcomeDos from "../../features/welcome/welcomedos";


export default function AppRouter() {
  return (
    <BrowserRouter>
      <LoadingProvider>
        <Routes>
          <Route path="/login" element={ <LoginPage /> } />
          <Route path="/home" element={ <HomePage /> } />
          <Route path="/*"
            element={
              <PrivateRoute>
                <LayoutProvider>
                <Routes>
                  <Route element={<Layout /> }>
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

