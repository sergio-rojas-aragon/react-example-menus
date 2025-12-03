import type { JSX } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../../store/store";
import MenuItem from "./SidebarMenu";
import type { OpcionesMenu } from "../../auth/auth.model";
//import { useLayout } from "../../../hooks/useLayout";

//   const {
//     sidebarCollapsed,
//     toggleMainMenus,
//   } = useLayout();

function ArmaMenus(opcionesMenu: any[]): object {
    let menuItems = "";

    let a: JSX.Element[] = [];

    console.log("Menu", opcionesMenu );
    // for (const opcion of opcionesMenu) {

    //     console.log("Opcion", opcion);

    //     if(opcion.subMenus.length > 0){
    //         console.log("Tiene submenus en for feo");
    //     }
    //     let { subMenus } = opcion;
    //     console.log("sub menus?", subMenus);
        
    // //     a.push(<MenuItem
    // //     key={opcion.id}
    // //     icon={opcion.iconName}
    // //     label={opcion.nombreMenu}
    // //     collapsed={false}
    // //     onClick={() => {
          
    // //     }}
    // //   />)
    // }

    for (let index = 0; index < opcionesMenu.length; index++) {
      const element = opcionesMenu[index];
      console.log("Elemento", element);
      if (element.SubMenus.length > 0) {
        console.log("Tiene submenus");
      }else{
        console.log("Submenus", element.SubMenus.length);
        a.push(
          <MenuItem
            key={element.id}
            icon={element.iconName}
            label={element.nombreMenu}
            collapsed={false}
            onClick={() => {}}
          />
        );
      }
      }


    //   <MenuItem
    //     key={4}
    //     icon="fa-solid fa-gear"
    //     label="Facturación"
    //     collapsed={sidebarCollapsed}
    //     onClick={() => {
    //       handleMenuClick(4);
    //     }}
    //     expandedFlag={openMenuId === 4}
    //   >
    return a;



    //   <MenuItem
    //     key={1}
    //     icon="fa-solid fa-house"
    //     label="Inicio"
    //     collapsed={sidebarCollapsed}
    //     onClick={() => {
    //       toggleMainMenus();
    //     }}
    //   />
}




function ArmaMenus2(opcionesMenu: OpcionesMenu[]): string { 

    const a = "hola"
    return a;
}


export default function Menu(): JSX.Element {
    const loginData = useSelector(
      (state: RootState) => state.auth.loginResponse
    );
    if (loginData) {
        const opcionesMenu = loginData.opcionesMenu;
        //const hola = ArmaMenus(opcionesMenu);
        const hola = ArmaMenus2(opcionesMenu);
    }else{
        return (
            <>
                <h1>Hola</h1>
            </>
        );
    }

    return (
        <>
            nada
        </>
    );
    }


}   



      {/* CONFIGURACIÓN */}
    //   <MenuItem
    //     key={3}
    //     icon="fa-solid fa-gear"
    //     label="Configuración"
    //     collapsed={sidebarCollapsed}
    //     onClick={() => {
    //       handleMenuClick(3);
    //     }}
    //     expandedFlag={openMenuId === 3}
    //   >
    //     <Collapse in={openMenuId === 3}>
    //       <div className="ms-3 mt-2">
    //         <div
    //           className="text-white mb-2"
    //           onClick={() => {
    //             handleSubItemClick();
    //           }}
    //         >
    //           welcome 1
    //         </div>
    //         <div
    //           className="text-white mb-2"
    //           onClick={() => {
    //             handleSubItemClick;
    //             navigate("/welcomedos");
    //           }}
    //         >
    //           welcome 2
    //         </div>
    //         <div className="text-white mb-2" onClick={handleSubItemClick}>
    //           Sub Item 3
    //         </div>
    //       </div>
    //     </Collapse>
    //   </MenuItem>