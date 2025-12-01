import { useEffect } from "react";
import { useNavigate } from "react-router-dom";


export default function RedirigiendoPage() {

    const navigate = useNavigate();

    // crea states usf
    //const [, set] = useState();
    
    useEffect(() => {
        navigate("/welcome");
    }, [] );

    return (
        
        <div className="container">
            <h1>Redirigiendo</h1>
        </div>
    );
}