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

interface MenuItemProps {
  icon: string;
  label: string;
  collapsed: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
  expandedFlag?: boolean;
}

export default function ResponsiveSidebarRB(): JSX.Element {

  const { hideMenus, collapsedMenu, setShowMobileMenu, showMobileMenu } = useLayout();
  // Submenú Configuración
  const [openConfig, setOpenConfig] = useState<boolean>(false);

  /* ----------------------------------------------------------
     FUNCIÓN: cuando un sub item es clickeado
     ---------------------------------------------------------- */
  const handleSubItemClick = () => {
    setOpenConfig(false); // cierra submenú
    //setCollapsed(true); // minimiza sidebar PC
    hideMenus();
    setShowMobileMenu(false); // cierra menú móvil
  };

  /* -----------------------------------------
     Click en CONFIGURACIÓN (PC)
     ----------------------------------------- */
  const handleConfigClick = () => {
    console.log(collapsedMenu);
    if (collapsedMenu) {
      //setCollapsed(false);
      hideMenus();
      console.log(collapsedMenu);
      setTimeout(() => setOpenConfig(true), 50);
    } else {
      setOpenConfig((s) => !s);
    }
  };

  return (
    <>
      {/* SIDEBAR PC */}
      <div
        className="bg-success text-white p-2 d-none d-md-flex flex-column sidebar-pc"
        style={{
          "--sidebar-width": `${collapsedMenu ? COLLAPSED : EXPANDED}px`,
          "--navbar-height": `${NAVBAR_HEIGHT}px`,
          "--sidebar-height": `calc(100vh - ${NAVBAR_HEIGHT}px)`
        } as React.CSSProperties}
      >
        <MenuItem
          icon="fa-solid fa-house"
          label="Inicio"
          collapsed={collapsedMenu}
          onClick={() => {}}
        />

        <MenuItem
          icon="fa-solid fa-user"
          label="Perfil"
          collapsed={collapsedMenu}
          onClick={() => {}}
        />

        {/* CONFIGURACIÓN */}
        <MenuItem
          icon="fa-solid fa-gear"
          label="Configuración"
          collapsed={collapsedMenu}
          onClick={handleConfigClick}
          expandedFlag={openConfig}
        >
          <Collapse in={openConfig && !collapsedMenu}>
            <div className="ms-3 mt-2">
              <div className="text-white mb-2" onClick={handleSubItemClick}>
                Sub Item 1
              </div>
              <div className="text-white mb-2" onClick={handleSubItemClick}>
                Sub Item 2
              </div>
              <div className="text-white mb-2" onClick={handleSubItemClick}>
                Sub Item 3
              </div>
            </div>
          </Collapse>
        </MenuItem>
      </div>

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

      {/* CONTENIDO PRINCIPAL */}
      <div
        className="p-3 content-wrapper"
        style={{
          marginTop: NAVBAR_HEIGHT,
          "--sidebar-width": `${collapsedMenu ? COLLAPSED : EXPANDED}px`,
        } as React.CSSProperties}
      >
        {/* BREADCRUMB */}
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb align-items-center">
            <li className="breadcrumb-item">
              <a
                href="#"
                className="text-decoration-none d-flex align-items-center"
              >
                <i className="fa-solid fa-house me-1"></i>
              </a>
            </li>

            <li className="breadcrumb-item">
              <a href="#">Configuración</a>
            </li>

            <li className="breadcrumb-item active" aria-current="page">
              Sub Item 1
            </li>
          </ol>
        </nav>

        {/* TÍTULO */}
        <h2 className="mt-2">Sub Item 1</h2>

        {/* TEXTO */}
        <p className="text-muted">
          Aquí puedes colocar contenido relacionado con{" "}
          <strong>Sub Item 1</strong>.
        </p>
      </div>
    </>
  );
}

/* ====================================================
   COMPONENTE MenuItem (tipado, con tooltip al colapsar)
   ==================================================== */
function MenuItem({
  icon,
  label,
  collapsed,
  onClick,
  children,
  expandedFlag,
}: MenuItemProps) {
  const content = (
    <div
      className="d-flex align-items-center text-white mb-1 p-2"
      style={{ cursor: "pointer", userSelect: "none" }}
      onClick={(e) => {
        e.stopPropagation();
        if (onClick) onClick();
      }}
    >
      <i className={`${icon} fs-5`} style={{ minWidth: 28 }} />

      {!collapsed && (
        <span className="ms-2 d-flex align-items-center justify-content-between w-100">
          <span>{label}</span>
          {children && (
            <i
              className={`fa-solid fa-chevron-${
                expandedFlag ? "down" : "right"
              } ms-2`}
            />
          )}
        </span>
      )}
    </div>
  );

  return (
    <>
      {collapsed ? (
        <OverlayTrigger placement="right" overlay={<Tooltip>{label}</Tooltip>}>
          <div>{content}</div>
        </OverlayTrigger>
      ) : (
        content
      )}

      {!collapsed && children}
    </>
  );
}
