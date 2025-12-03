
import { useSelector } from "react-redux";
import type { RootState } from "../app/store/store";


export default function useAuth(){
    const loginData = useSelector((state : RootState) => state.auth.loginResponse);
    return { ...loginData }
}


