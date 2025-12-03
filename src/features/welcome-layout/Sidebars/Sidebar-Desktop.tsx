import { Collapse } from "react-bootstrap";
import { COLLAPSED, EXPANDED, NAVBAR_HEIGHT } from "../../../constants";
import { useLayout } from "../../../hooks/useLayout";
import MenuItem from "../Menus/SidebarMenu";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Menu from "../Menus/Menu";

export default function SidebarDesktop() {
  const {
    sidebarCollapsed,
    handleSubItemClick,
    handleSidebarCollapsed,
    toggleMainMenus,
  } = useLayout();

  const [openMenuId, setOpenMenuId] = useState<number | null>(null);

  const navigate = useNavigate();

  // en configuracion, se tienen que desplegar los subitems solo si el sidebar no está colapsado
  const handleMenuClick = (id: number) => {
    // si esta cerrada el sidebar

    if (sidebarCollapsed) {
      handleSidebarCollapsed(true); // colapsa sidebar
    } else {
        // si esta abierto
        setOpenMenuId(prevId => (prevId === id ? null : id));

    //     if (openConfig) {
    //     handleOpenConfig(false);
    //   } else {
    //     handleOpenConfig(true);
    //   }
    }
  };

  return (
    <div
      className="bg-success text-white p-2 d-none d-md-flex flex-column sidebar-pc"
      style={
        {
          "--sidebar-width": `${sidebarCollapsed ? COLLAPSED : EXPANDED}px`,
          "--navbar-height": `${NAVBAR_HEIGHT}px`,
          "--sidebar-height": `calc(100vh - ${NAVBAR_HEIGHT}px)`,
        } as React.CSSProperties
      }
    >
      <MenuItem
        key={1}
        icon="fa-solid fa-house"
        label="Inicio"
        collapsed={sidebarCollapsed}
        onClick={() => {
          toggleMainMenus();
        }}
      />

      <MenuItem
        key={2}
        icon="fa-solid fa-user"
        label="Perfil"
        collapsed={sidebarCollapsed}
        onClick={() => {
          toggleMainMenus();
        }}
      />

      {/* CONFIGURACIÓN */}
      <MenuItem
        key={3}
        icon="fa-solid fa-gear"
        label="Configuración"
        collapsed={sidebarCollapsed}
        onClick={() => {
          handleMenuClick(3);
        }}
        expandedFlag={openMenuId === 3}
      >
        <Collapse in={openMenuId === 3}>
          <div className="ms-3 mt-2">
            <div
              className="text-white mb-2"
              onClick={() => {
                handleSubItemClick();
              }}
            >
              welcome 1
            </div>
            <div
              className="text-white mb-2"
              onClick={() => {
                handleSubItemClick;
                navigate("/welcomedos");
              }}
            >
              welcome 2
            </div>
            <div className="text-white mb-2" onClick={handleSubItemClick}>
              Sub Item 3
            </div>
          </div>
        </Collapse>
      </MenuItem>

      {/* Facturación */}
      <MenuItem
        key={4}
        icon="fa-solid fa-gear"
        label="Facturación"
        collapsed={sidebarCollapsed}
        onClick={() => {
          handleMenuClick(4);
        }}
        expandedFlag={openMenuId === 4}
      >
        <Collapse in={openMenuId === 4}>
          <div className="ms-3 mt-2">
            <div
              className="text-white mb-2"
              onClick={() => {
                handleSubItemClick();
              }}
            >
              welcome 1
            </div>
            <div
              className="text-white mb-2"
              onClick={() => {
                handleSubItemClick;
                navigate("/welcomedos");
              }}
            >
              welcome 2
            </div>
            <div className="text-white mb-2" onClick={handleSubItemClick}>
              Sub Item 3
            </div>
          </div>
        </Collapse>
      </MenuItem>

      <Menu />
    </div>
  );
}
