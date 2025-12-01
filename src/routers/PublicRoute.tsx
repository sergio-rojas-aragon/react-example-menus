import type { JSX } from "@emotion/react/jsx-runtime"
import useAuth from "../hooks/useAuth"
import { Navigate } from "react-router-dom";

interface Props {
    children: JSX.Element
}


export const PublicRoute = ({ children } : Props) => {

    const { token } = useAuth();
    
    // si no tiene token se va a la pagina principal
    if (!token) {
        return <Navigate to="/"></Navigate>
    }else{
    
        return 
    }
}