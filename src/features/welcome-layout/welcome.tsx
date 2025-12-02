import Header from "./Header";
import Sidebar from "./Sidebar";


export default function WelcomePage() {


    return(
        <>
            <Header/>
            <div className="d-flex">
                <Sidebar />
            </div>
        </>
    );

}