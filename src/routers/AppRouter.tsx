import { BrowserRouter, Routes, Route } from "react-router-dom";
import InicioPage from "../features/inicio/inicio";
import RedirigiendoPage from "../features/redirigiendo";
import { LoadingProvider } from "../contexts/LoadingContext";
import WelcomePage from "../features/welcome-layout/welcome";


export default function AppRouter() {
  return (
    <BrowserRouter>
      <LoadingProvider>
        <Routes>
          <Route path="/" 
          
            element={
                <Routes>
                  <Route path="/inicio" element={ <InicioPage/> } />
                </Routes>
              
            } />
          <Route path="/redirigiendo" element={<RedirigiendoPage />} />
          <Route path="/welcome" element={<WelcomePage />} />
        </Routes>
      </LoadingProvider>
    </BrowserRouter>
  );
}


              // <PublicRoute>
              //   <Routes>
              //     <Route path="/" element={ <InicioPage/> } />
              //   </Routes>
              // </PublicRoute>