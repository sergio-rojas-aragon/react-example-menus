
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";


export default function useAuth(){
    const loginData = useSelector((state : RootState) => state.auth.loginResponse);
    return { ...loginData }
}


// export const useAuth = () {

// }