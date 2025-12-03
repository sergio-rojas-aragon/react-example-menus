// ResponsiveSidebarRB.tsx
import React, { useState, type JSX } from "react";
import {
  Offcanvas,
  OverlayTrigger,
  Tooltip,
  Collapse,
} from "react-bootstrap";
import { useLayout } from "../../hooks/useLayout";
import { COLLAPSED, EXPANDED, NAVBAR_HEIGHT } from "../../constants";
import "./layoutwrapper.css";
import BreadcrumbWrapper from "./breadcrumb";
import { Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import SidebarDesktop from "./Sidebar-Desktop";



export default function SidebarResponsive(): JSX.Element {

  const {  setShowMobileMenu, showMobileMenu, handleSubItemClick } = useLayout();
  // Submenú Configuración
  //const [openConfig, setOpenConfig] = useState<boolean>(false);

  return (
    <>
      {/* SIDEBAR PC */}
      <SidebarDesktop />

      {/* MENÚ MÓVIL OFFCANVAS */}
      <Offcanvas
        show={showMobileMenu}
        onHide={() => setShowMobileMenu(false)}
        placement="start"
        className="bg-dark text-white d-md-none"
      >
        <Offcanvas.Header closeButton closeVariant="white">
          <Offcanvas.Title>Menú</Offcanvas.Title>
        </Offcanvas.Header>

        <Offcanvas.Body>
          <ul className="list-unstyled">
            <li className="mb-3" onClick={handleSubItemClick}>
              Inicio
            </li>
            <li className="mb-3" onClick={handleSubItemClick}>
              Perfil
            </li>

            <li className="mt-3">Configuración</li>
            <ul className="ms-3">
              <li onClick={handleSubItemClick}>Sub Item 1</li>
              <li onClick={handleSubItemClick}>Sub Item 2</li>
              <li onClick={handleSubItemClick}>Sub Item 3</li>
            </ul>
          </ul>
        </Offcanvas.Body>
      </Offcanvas>


    </>
  );
}

