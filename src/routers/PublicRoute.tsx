import type { JSX } from "@emotion/react/jsx-runtime"
import useAuth from "../hooks/useAuth"
import { Navigate } from "react-router-dom";

interface Props {
    children: JSX.Element
}


export const PublicRoute = ({ children } : Props) => {

    const { usrToken } = useAuth();

    console.log("PublicRoute", usrToken);
    
    // si no tiene token se va a la pagina principal
    if (!usrToken) {
        return <Navigate to="/login"/>
    }
}