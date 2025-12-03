import type { JSX } from "react";
import { Offcanvas } from "react-bootstrap";
import { useLayout } from "../../../../hooks/useLayout";



export default function SidebarMobile(): JSX.Element {
    const {  setShowMobileMenu, showMobileMenu, handleSubItemClick } = useLayout();
    return (
    <>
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