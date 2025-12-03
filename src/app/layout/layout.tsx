import { Outlet } from "react-router-dom";
import Header from "./components/header.navbar";
import Sidebar from "./components/sidebars/sidebar";
import BreadcrumbWrapper from "./components/breadcrumb";
import { COLLAPSED, EXPANDED, NAVBAR_HEIGHT } from "../../shared/constants";
import { useLayout } from "../../hooks/useLayout";


export default function Layout() {

    const { sidebarCollapsed } = useLayout();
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
                    "--sidebar-width": `${sidebarCollapsed ? COLLAPSED : EXPANDED}px`,
                    } as React.CSSProperties}
                >
                    {/* BREADCRUMB */}
                    <BreadcrumbWrapper />


                    <Outlet />
                </div>
            </div>
        </>
    );

}