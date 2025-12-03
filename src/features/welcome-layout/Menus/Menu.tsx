
import type { OpcionesMenu } from "../../auth/auth.model";

interface MenuProps {
    opcionesMenu: OpcionesMenu[] | null | undefined;
}


export default function Menu({ opcionesMenu } : MenuProps  ) {

  opcionesMenu = opcionesMenu ?? [];

  return (
    <ul>
      { opcionesMenu.map((opcion) => (
        <li>
          { opcion.nombreMenu }
          { opcion.SubMenus.length > 0 && (
            <Menu opcionesMenu={opcion.SubMenus} />
          )}
        </li>
      ))
      }
    </ul>
  );
  
}
