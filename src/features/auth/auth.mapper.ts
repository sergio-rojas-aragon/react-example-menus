import type { LoginResponse, OpcionesMenu, Perfil, UsrToken, Usuario } from "./auth.model";


export const AuthMapper = (raw :any) : LoginResponse => {
    //console.log(raw);

    // primera limpieza

    //console.log("raw data", raw);

    const data = raw.data;

    console.log("data", data);

    const usr = data.usuario;
    const rawPerfil = data.perfil;
    const opMenu = data.opcionesMenus;
    const rawToken = data.token;


    // parse

    const usuario : Usuario = usr as Usuario;

    const perfil : Perfil = {
        id: rawPerfil.id,
        nombrePerfil: rawPerfil.nombrePerfil,
        descripcionPerfil: rawPerfil.descripcionPerfil,
        esAdmin: rawPerfil.esAdmin,
    }    

    // menu
    const menu : OpcionesMenu[] = opMenu as OpcionesMenu[];
    
    //console.log("menu", menu[0].SubMenus[0].uri);

    // token
    //console.log("token", rawToken);

    const token: UsrToken = rawToken as UsrToken;

    //console.log("token final", token);

    const loginResponse : LoginResponse = {
        usrToken : token,
        opcionesMenu : menu,
        perfil: perfil,
        usuario: usuario,
    }

    return loginResponse;
}
