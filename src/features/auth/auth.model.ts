export interface LoginResponse {
    usuario: Usuario;
    perfil: Perfil;
    opcionesMenu?: OpcionesMenu[] | null;
    usrToken : UsrToken,
}

export interface Usuario{
    id: number;
    uniqueId: string;
    name: string;
    userName: string;
    userWalmart: string | null;
    fechaCreacion: string;
    fechaModificacion: string;
    primerAcceso: string;
    ultimoAcceso: string;
    email: string;
}

export interface Perfil{
    id: number;
    nombrePerfil: string;
    descripcionPerfil: string;
    esAdmin: boolean;
}

export interface OpcionesMenu{
    id: number;
    nombreMenu: string;
    uri: string | null;
    orden : number;
    iconName: string | null;
    SubMenus : OpcionesMenu[];
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface UsrToken {
    token: string;
    tokenType: string;
}
