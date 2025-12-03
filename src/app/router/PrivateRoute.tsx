
import { Navigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";


export default function PrivateRoute({ children } :{ children: React.ReactNode } ) {

    const { usrToken } = useAuth();

    if (!usrToken) {
        return <Navigate to="/login" />
    }
    
    return children;

}