import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";



const Header = () => {

       const loginData = useSelector((state : RootState) => state.auth.loginResponse);

       console.log("login data", loginData);

    return (
        <h1>header</h1>

    );
}

export default Header;