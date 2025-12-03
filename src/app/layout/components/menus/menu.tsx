
import { useState } from "react";
import { useLayout } from "../../../../hooks/useLayout";
import type { OpcionesMenu } from "../../../../features/auth/auth.model";
import "../../styles/menuitem.styles.css";

interface MenuProps {
    opcionesMenu: OpcionesMenu[] | null | undefined;
}


export default function Menu({ opcionesMenu } : MenuProps  ) {

  const { sidebarCollapsed, handleSidebarCollapsed } = useLayout();
  const [openItemId, setOpenItemId] = useState<number | null>(null);

  const handleClick = (id: number) => {
    if (sidebarCollapsed) {
      // si está colapsado → abrir sidebar COMPLETO
      handleSidebarCollapsed(false);
      return;
    }

    // si está abierto → abrir/cerrar submenu
    setOpenItemId(prev => (prev === id ? null : id));
  };


  opcionesMenu = opcionesMenu ?? [];

  return (

    <ul className="list-unstyled nav flex-column"
      style={{ cursor: "pointer", userSelect: "none" }}
    >
     
      { opcionesMenu.map((opcion) => (
         

        <li key={opcion.id} 
          className="nav-item " 
          style={{ }}>
          
          <div 
            className="nav-link d-flex align-items-center text-white" 
            style={{ paddingLeft: '8px' }}
            onClick={() => handleClick(opcion.id)}>
            { opcion.iconName && (
              <i className={`${opcion.iconName} fs-5`} style={{ minWidth: 28 }} />
            )}
            <span className="ms-2 d-flex align-items-center justify-content-between w-100">{ opcion.nombreMenu }</span>
            { opcion.iconName && opcion.SubMenus.length > 0 && (
              <i
                className={`fa-solid fa-chevron-${
                  openItemId === opcion.id ? "down" : "right"
                } ms-2`}
              />
            )}
          </div>
            
          { opcion.SubMenus.length > 0 && openItemId === opcion.id && (
            <div className="ms-1">
            <Menu opcionesMenu={opcion.SubMenus} />
            </div>
          )}
        </li>
      ))
      }
    </ul>
  );
  
}
