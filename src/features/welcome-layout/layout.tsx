import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import BreadcrumbWrapper from "./breadcrumb";
import { COLLAPSED, EXPANDED, NAVBAR_HEIGHT } from "../../constants";
import { useLayout } from "../../hooks/useLayout";


export default function Layout() {

    const { collapsedMenu } = useLayout();
    return(
        <>
            <Header/>
            <div className="d-flex">
                <Sidebar />
                {/* CONTENIDO PRINCIPAL */}
                <div
                    className="p-3 content-wrapper"
                    style={{
                    marginTop: NAVBAR_HEIGHT,
                    "--sidebar-width": `${collapsedMenu ? COLLAPSED : EXPANDED}px`,
                    } as React.CSSProperties}
                >
                    {/* BREADCRUMB */}
                    <BreadcrumbWrapper />

                    {/* TÍTULO */}
                    {/* <h2 className="mt-2">Sub Item 1</h2> */}

                    {/* TEXTO */}
                    {/* <p className="text-muted">
                    Aquí puedes colocar contenido relacionado con{" "}
                    <strong>Sub Item 1</strong>.
                    </p> */}

                    <Outlet />
                </div>
            </div>
        </>
    );

}