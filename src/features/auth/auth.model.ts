export interface LoginResponse {
    usuario: Usuario;
    perfil: Perfil;
    opcionesMenu: OpcionesMenu[];
    token : Token,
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

export interface Token {
    token: string;
    tokenType: string;
}


//             "opcionesMenus": [
//                 {
//                     "id": 45,
//                     "nombreMenu": "Desarrollo",
//                     "uri": "",
//                     "orden": 10,
//                     "iconName": "fas fa-box-open",
//                     "SubMenus": [
//                         {
//                             "id": 56,
//                             "nombreMenu": "Mnt.Sectores CD",
//                             "uri": "/mantencionSectores",
//                             "orden": 10,
//                             "iconName": null,
//                             "SubMenus": []
//                         }
//                     ]
//                 },




//{
//     "data": {
//         "code": 200,
//         "message": "Exito",
//         "total": 1,
//         "data": {
//             "usuario": {
//                 "id": 2,
//                 "uniqueId": "testUser",
//                 "name": "Test User",
//                 "userName": "Test User",
//                 "userWalmart": null,
//                 "fechaCreacion": "2025-07-22T17:58:48.416Z",
//                 "fechaModificacion": "2025-07-22T17:58:48.416Z",
//                 "primerAcceso": "2025-07-22T17:58:49.173Z",
//                 "ultimoAcceso": "2025-11-28T16:16:31.840Z",
//                 "email": "testuser@test.com",
//                 "usuarioPerfils": [
//                     {
//                         "id": 1,
//                         "fechaCreacion": "2025-07-22T17:58:48.766Z",
//                         "fechaModificacion": "2025-07-22T17:58:48.766Z",
//                         "modifiedByIdUsr": 1,
//                         "createdByIdUsr": 1,
//                         "idPerfil": {
//                             "id": 1,
//                             "nombrePerfil": "Administrador",
//                             "descripcionPerfil": "Perfil Administrador",
//                             "fechaCreacion": "2022-01-12T00:00:00.000Z",
//                             "fechaModificacion": "2022-01-25T19:55:55.984Z",
//                             "createdBy": 1,
//                             "modifiedBy": 1,
//                             "estado": true,
//                             "esAdmin": true
//                         }
//                     }
//                 ],
//                 "usuarioColaboradors": []
//             },
//             "token": {
//                 "tokenType": "Bearer",
//                 "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZFVzdWFyaW8iOjIsImVtYWlsIjoidGVzdHVzZXJAdGVzdC5jb20iLCJwZXJmaWwiOnsiaWQiOjEsImVzQWRtaW4iOnRydWUsInJlc3RyaWNjaW9uRGF0YSI6ZmFsc2UsImlkTWVudXMiOlsyLDMsNCw0Miw5LDEwLDExLDEyLDEzLDE0LDE1LDE2LDE3LDE4LDE5LDIwLDIxLDIyLDIzLDI0LDI1LDI3LDI4LDI5LDMwLDMxLDMyLDMzLDUsNiw3LDgsMzQsMzgsNDUsNDcsNDgsNDksNTAsNTYsNTgsNTksNjAsNjEsNjIsNjcsNzAsNTEsNTIsNTNdfSwiaWF0IjoxNzY0MzU3Njg5LCJleHAiOjE3NjQzNjg0ODl9.IRDzARAvMetyVy6Udhbw5vtlfD6j9nSnfFGsHKdT7Rc"
//             },
//             "perfil": {
//                 "id": 1,
//                 "nombrePerfil": "Administrador",
//                 "descripcionPerfil": "Perfil Administrador",
//                 "fechaCreacion": "2022-01-12T00:00:00.000Z",
//                 "fechaModificacion": "2022-01-25T19:55:55.984Z",
//                 "createdBy": 1,
//                 "modifiedBy": 1,
//                 "estado": true,
//                 "esAdmin": true,
//                 "rolPerfils": [
//                     {
//                         "id": 1,
//                         "fechaModificacion": "2022-01-12T00:00:00.000Z",
//                         "fechaCreacion": "2022-01-12T00:00:00.000Z",
//                         "modifiedByIdUsr": 1,
//                         "createdByIdUsr": 1,
//                         "estado": true,
//                         "idRol": {
//                             "id": 1,
//                             "nombreRol": "Todos los Menus",
//                             "fechaCreacion": "2022-01-12T00:00:00.000Z",
//                             "fechaModificacion": "2022-01-25T18:31:30.535Z",
//                             "descripcionRol": "Acceso a todos los menus",
//                             "estado": true,
//                             "createdBy": 1,
//                             "modifiedBy": 1,
//                             "rolMenus": [
//                                 {
//                                     "id": 1,
//                                     "fechaModificacion": "2022-03-04T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-04T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 2,
//                                         "nombreMenu": "Forms. de Absentismos",
//                                         "uri": "",
//                                         "idMenuPadre": 5,
//                                         "fechaCreacion": "2022-02-02T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-28T11:47:05.578Z",
//                                         "orden": 14,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 2,
//                                     "fechaModificacion": "2022-03-04T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-04T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 3,
//                                         "nombreMenu": "Absentismos",
//                                         "uri": "/absentismos",
//                                         "idMenuPadre": 2,
//                                         "fechaCreacion": "2022-01-11T22:06:36.873Z",
//                                         "fechaModificacion": "2022-02-28T11:48:34.458Z",
//                                         "orden": 1,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 3,
//                                     "fechaModificacion": "2022-03-04T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-04T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 4,
//                                         "nombreMenu": "Vacaciones",
//                                         "uri": "/vacaciones",
//                                         "idMenuPadre": 2,
//                                         "fechaCreacion": "2022-01-11T22:06:36.876Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.876Z",
//                                         "orden": 2,
//                                         "iconName": null,
//                                         "estado": false
//                                     }
//                                 },
//                                 {
//                                     "id": 4,
//                                     "fechaModificacion": "2022-03-04T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-04T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 42,
//                                         "nombreMenu": "Forms. de Absentismos",
//                                         "uri": "",
//                                         "idMenuPadre": 34,
//                                         "fechaCreacion": "2022-02-02T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-28T11:47:05.578Z",
//                                         "orden": 8,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 5,
//                                     "fechaModificacion": "2022-01-12T21:04:51.606Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.606Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 9,
//                                         "nombreMenu": "Mantención de Colaboradores",
//                                         "uri": "/colaboradores/interno",
//                                         "idMenuPadre": 5,
//                                         "fechaCreacion": "2022-01-11T22:06:36.836Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.836Z",
//                                         "orden": 1,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 6,
//                                     "fechaModificacion": "2022-01-12T21:04:51.626Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.626Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 10,
//                                         "nombreMenu": "Reportes Personal Externo",
//                                         "uri": "/reportes",
//                                         "idMenuPadre": 5,
//                                         "fechaCreacion": "2022-01-11T22:06:36.853Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.853Z",
//                                         "orden": 11,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 7,
//                                     "fechaModificacion": "2022-01-12T21:04:51.630Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.630Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 11,
//                                         "nombreMenu": "Cargas Masivas",
//                                         "uri": "/cargasmasivas",
//                                         "idMenuPadre": 5,
//                                         "fechaCreacion": "2022-01-11T22:06:36.860Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.860Z",
//                                         "orden": 6,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 8,
//                                     "fechaModificacion": "2022-01-12T21:04:51.633Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.633Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 12,
//                                         "nombreMenu": "Recepción de Documentos",
//                                         "uri": "/recepcionDocumentos",
//                                         "idMenuPadre": 5,
//                                         "fechaCreacion": "2022-01-11T22:06:36.860Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.860Z",
//                                         "orden": 8,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 9,
//                                     "fechaModificacion": "2022-01-12T21:04:51.636Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.636Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 13,
//                                         "nombreMenu": "Consulta de Documentos",
//                                         "uri": "/consultaDocumentos",
//                                         "idMenuPadre": 5,
//                                         "fechaCreacion": "2022-01-11T22:06:36.863Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.863Z",
//                                         "orden": 9,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 10,
//                                     "fechaModificacion": "2022-01-12T21:04:51.640Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.640Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 14,
//                                         "nombreMenu": "Consulta de documentos Pilar",
//                                         "uri": "/consultaDocumentosPilar",
//                                         "idMenuPadre": 5,
//                                         "fechaCreacion": "2022-01-11T22:06:36.870Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.870Z",
//                                         "orden": 12,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 11,
//                                     "fechaModificacion": "2022-01-12T21:04:51.643Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.643Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 15,
//                                         "nombreMenu": "Reporte de planta",
//                                         "uri": "/reportesPlanta",
//                                         "idMenuPadre": 5,
//                                         "fechaCreacion": "2022-01-11T22:06:36.870Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.870Z",
//                                         "orden": 4,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 12,
//                                     "fechaModificacion": "2022-01-12T21:04:51.646Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.646Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 16,
//                                         "nombreMenu": "Absentismos",
//                                         "uri": "/absentismos",
//                                         "idMenuPadre": 42,
//                                         "fechaCreacion": "2022-01-11T22:06:36.873Z",
//                                         "fechaModificacion": "2022-02-28T11:48:34.458Z",
//                                         "orden": 8,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 13,
//                                     "fechaModificacion": "2022-01-12T21:04:51.650Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.650Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 17,
//                                         "nombreMenu": "Vacaciones",
//                                         "uri": "/vacaciones",
//                                         "idMenuPadre": 42,
//                                         "fechaCreacion": "2022-01-11T22:06:36.876Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.876Z",
//                                         "orden": 9,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 14,
//                                     "fechaModificacion": "2022-01-12T21:04:51.653Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.653Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 18,
//                                         "nombreMenu": "Consulta Colaboradores",
//                                         "uri": "/consultaColaboradores",
//                                         "idMenuPadre": 5,
//                                         "fechaCreacion": "2022-01-11T22:06:36.880Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.880Z",
//                                         "orden": 10,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 15,
//                                     "fechaModificacion": "2022-01-12T21:04:51.656Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.656Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 19,
//                                         "nombreMenu": "Mantención Personal Externo",
//                                         "uri": "/colaboradores/externo",
//                                         "idMenuPadre": 5,
//                                         "fechaCreacion": "2022-01-11T22:06:36.883Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.883Z",
//                                         "orden": 2,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 16,
//                                     "fechaModificacion": "2022-01-12T21:04:51.660Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.660Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 20,
//                                         "nombreMenu": "Casilleros",
//                                         "uri": "",
//                                         "idMenuPadre": 5,
//                                         "fechaCreacion": "2022-01-11T22:06:36.886Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.886Z",
//                                         "orden": 3,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 17,
//                                     "fechaModificacion": "2022-01-12T21:04:51.663Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.663Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 21,
//                                         "nombreMenu": "Cargos",
//                                         "uri": "/cargos",
//                                         "idMenuPadre": 6,
//                                         "fechaCreacion": "2022-01-11T22:06:36.890Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.890Z",
//                                         "orden": 3,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 18,
//                                     "fechaModificacion": "2022-01-12T21:04:51.666Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.666Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 22,
//                                         "nombreMenu": "Tipo de contratos",
//                                         "uri": "/tipoContratos",
//                                         "idMenuPadre": 6,
//                                         "fechaCreacion": "2022-01-11T22:06:36.890Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.890Z",
//                                         "orden": 9,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 19,
//                                     "fechaModificacion": "2022-01-12T21:04:51.670Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.670Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 23,
//                                         "nombreMenu": "Centros de distribución",
//                                         "uri": "/centroDistribuciones",
//                                         "idMenuPadre": 6,
//                                         "fechaCreacion": "2022-01-11T22:06:36.893Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.893Z",
//                                         "orden": 2,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 20,
//                                     "fechaModificacion": "2022-01-12T21:04:51.670Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.670Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 24,
//                                         "nombreMenu": "Empresas",
//                                         "uri": "/empresas",
//                                         "idMenuPadre": 6,
//                                         "fechaCreacion": "2022-01-11T22:06:36.896Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.896Z",
//                                         "orden": 6,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 21,
//                                     "fechaModificacion": "2022-01-12T21:04:51.673Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.673Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 25,
//                                         "nombreMenu": "Movilizaciones",
//                                         "uri": "/movilizaciones",
//                                         "idMenuPadre": 6,
//                                         "fechaCreacion": "2022-01-11T22:06:36.900Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.900Z",
//                                         "orden": 8,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 23,
//                                     "fechaModificacion": "2022-01-12T21:04:51.680Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.680Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 27,
//                                         "nombreMenu": "Géneros",
//                                         "uri": "/generos",
//                                         "idMenuPadre": 6,
//                                         "fechaCreacion": "2022-01-11T22:06:36.906Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.906Z",
//                                         "orden": 7,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 24,
//                                     "fechaModificacion": "2022-01-12T21:04:51.683Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.683Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 28,
//                                         "nombreMenu": "Áreas",
//                                         "uri": "/areas",
//                                         "idMenuPadre": 6,
//                                         "fechaCreacion": "2022-01-11T22:06:36.910Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.910Z",
//                                         "orden": 1,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 25,
//                                     "fechaModificacion": "2022-01-12T21:04:51.686Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.686Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 29,
//                                         "nombreMenu": "Casilleros",
//                                         "uri": "/Casilleros",
//                                         "idMenuPadre": 6,
//                                         "fechaCreacion": "2022-01-11T22:06:36.913Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.913Z",
//                                         "orden": 4,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 26,
//                                     "fechaModificacion": "2022-01-12T21:04:51.690Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.690Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 30,
//                                         "nombreMenu": "Códigos Sap",
//                                         "uri": "/codigosSap",
//                                         "idMenuPadre": 6,
//                                         "fechaCreacion": "2022-01-11T22:06:36.916Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.916Z",
//                                         "orden": 5,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 27,
//                                     "fechaModificacion": "2022-01-12T21:04:51.693Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.693Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 31,
//                                         "nombreMenu": "Tipos de Absentismos",
//                                         "uri": "/tiposAbsentismos",
//                                         "idMenuPadre": 6,
//                                         "fechaCreacion": "2022-01-11T22:06:36.916Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.916Z",
//                                         "orden": 11,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 28,
//                                     "fechaModificacion": "2022-01-12T21:04:51.696Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.696Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 32,
//                                         "nombreMenu": "Tipo de Vacaciones",
//                                         "uri": "/tiposVacaciones",
//                                         "idMenuPadre": 6,
//                                         "fechaCreacion": "2022-01-11T22:06:36.920Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.920Z",
//                                         "orden": 10,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 29,
//                                     "fechaModificacion": "2022-01-12T21:04:51.696Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.696Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 33,
//                                         "nombreMenu": "Admin. Equipos",
//                                         "uri": "/equipos",
//                                         "idMenuPadre": 7,
//                                         "fechaCreacion": "2022-01-11T22:06:36.923Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.923Z",
//                                         "orden": 1,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 50,
//                                     "fechaModificacion": "2022-03-04T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-04T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 5,
//                                         "nombreMenu": "Recursos Humanos",
//                                         "uri": "",
//                                         "idMenuPadre": null,
//                                         "fechaCreacion": "2022-01-11T21:59:43.250Z",
//                                         "fechaModificacion": "2022-01-11T21:59:43.250Z",
//                                         "orden": 30,
//                                         "iconName": "far fa-user",
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 51,
//                                     "fechaModificacion": "2022-03-04T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-04T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 6,
//                                         "nombreMenu": "Mantenedores",
//                                         "uri": "",
//                                         "idMenuPadre": null,
//                                         "fechaCreacion": "2022-01-11T21:59:43.270Z",
//                                         "fechaModificacion": "2022-01-11T21:59:43.270Z",
//                                         "orden": 110,
//                                         "iconName": "fas fa-tasks",
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 52,
//                                     "fechaModificacion": "2022-03-04T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-04T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 7,
//                                         "nombreMenu": "Admin. Personal",
//                                         "uri": "",
//                                         "idMenuPadre": null,
//                                         "fechaCreacion": "2022-01-11T21:59:43.273Z",
//                                         "fechaModificacion": "2022-01-11T21:59:43.273Z",
//                                         "orden": 90,
//                                         "iconName": "fas fa-user-cog",
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 53,
//                                     "fechaModificacion": "2022-03-04T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-04T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 8,
//                                         "nombreMenu": "Admin. Plataforma",
//                                         "uri": "",
//                                         "idMenuPadre": null,
//                                         "fechaCreacion": "2022-01-11T21:59:43.273Z",
//                                         "fechaModificacion": "2022-01-11T21:59:43.273Z",
//                                         "orden": 100,
//                                         "iconName": "fas fa-user-shield",
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 54,
//                                     "fechaModificacion": "2022-03-04T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-04T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 34,
//                                         "nombreMenu": "Repositorio de Datos",
//                                         "uri": "",
//                                         "idMenuPadre": null,
//                                         "fechaCreacion": "2022-01-31T13:27:33.490Z",
//                                         "fechaModificacion": "2022-01-31T13:27:33.490Z",
//                                         "orden": 40,
//                                         "iconName": "fas fa-database",
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 57,
//                                     "fechaModificacion": "2022-03-04T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-04T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 38,
//                                         "nombreMenu": "Asociar Usuario de GLS",
//                                         "uri": "/usuarioGLS",
//                                         "idMenuPadre": 34,
//                                         "fechaCreacion": "2022-01-31T13:34:43.933Z",
//                                         "fechaModificacion": "2022-01-31T13:34:43.933Z",
//                                         "orden": 4,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 65,
//                                     "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                     "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 45,
//                                         "nombreMenu": "Desarrollo",
//                                         "uri": "",
//                                         "idMenuPadre": null,
//                                         "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                         "orden": 10,
//                                         "iconName": "fas fa-box-open",
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 67,
//                                     "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                     "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 47,
//                                         "nombreMenu": "Supervisor",
//                                         "uri": "",
//                                         "idMenuPadre": null,
//                                         "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                         "orden": 80,
//                                         "iconName": "fab fa-rev",
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 68,
//                                     "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                     "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 48,
//                                         "nombreMenu": "Roles",
//                                         "uri": "/roles",
//                                         "idMenuPadre": 8,
//                                         "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                         "orden": 10,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 69,
//                                     "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                     "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 49,
//                                         "nombreMenu": "Perfiles",
//                                         "uri": "/perfiles",
//                                         "idMenuPadre": 8,
//                                         "fechaCreacion": "2022-02-10T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                         "orden": 20,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 70,
//                                     "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                     "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 50,
//                                         "nombreMenu": "Usuarios",
//                                         "uri": "/usuarios",
//                                         "idMenuPadre": 8,
//                                         "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                         "orden": 30,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 72,
//                                     "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                     "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 56,
//                                         "nombreMenu": "Mnt.Sectores CD",
//                                         "uri": "/mantencionSectores",
//                                         "idMenuPadre": 45,
//                                         "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                         "orden": 10,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 73,
//                                     "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                     "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 58,
//                                         "nombreMenu": "Consulta Documentos",
//                                         "uri": "/consultaDocumentos",
//                                         "idMenuPadre": 47,
//                                         "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                         "orden": 10,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 74,
//                                     "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                     "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 59,
//                                         "nombreMenu": "Consulta Colaborador",
//                                         "uri": "/consultaColaboradores",
//                                         "idMenuPadre": 47,
//                                         "fechaCreacion": "2022-02-18T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-18T00:00:00.000Z",
//                                         "orden": 20,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 75,
//                                     "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                     "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 60,
//                                         "nombreMenu": "Consulta Documentos Finalizados",
//                                         "uri": "/consultaDocumentos",
//                                         "idMenuPadre": 47,
//                                         "fechaCreacion": "2022-02-18T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-18T00:00:00.000Z",
//                                         "orden": 30,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 76,
//                                     "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                     "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 61,
//                                         "nombreMenu": "Consulta Documentos Pilar",
//                                         "uri": "/consultaDocumentosPilar",
//                                         "idMenuPadre": 47,
//                                         "fechaCreacion": "2022-02-18T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-18T00:00:00.000Z",
//                                         "orden": 40,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 77,
//                                     "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                     "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 62,
//                                         "nombreMenu": "Mantencion Personal Externo",
//                                         "uri": "/colaboradores/externo",
//                                         "idMenuPadre": 47,
//                                         "fechaCreacion": "2022-02-18T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-18T00:00:00.000Z",
//                                         "orden": 50,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 84,
//                                     "fechaModificacion": "2022-03-14T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-14T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 67,
//                                         "nombreMenu": "Casilla colaborador",
//                                         "uri": "/casilleros-colaboradores",
//                                         "idMenuPadre": 20,
//                                         "fechaCreacion": "2022-03-01T00:00:00.000Z",
//                                         "fechaModificacion": "2022-03-01T00:00:00.000Z",
//                                         "orden": 2,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 85,
//                                     "fechaModificacion": "2022-03-04T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-04T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 70,
//                                         "nombreMenu": "Mnt de Casilleros",
//                                         "uri": "/Casilleros",
//                                         "idMenuPadre": 20,
//                                         "fechaCreacion": "2022-03-01T00:00:00.000Z",
//                                         "fechaModificacion": "2022-03-01T00:00:00.000Z",
//                                         "orden": 1,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 134,
//                                     "fechaModificacion": "2025-07-18T14:01:41.733Z",
//                                     "fechaCreacion": "2025-07-18T14:01:41.733Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 51,
//                                         "nombreMenu": "ScoreCard y Kpi",
//                                         "uri": "",
//                                         "idMenuPadre": null,
//                                         "fechaCreacion": "2025-07-18T14:01:41.726Z",
//                                         "fechaModificacion": "2025-07-18T14:01:41.726Z",
//                                         "orden": 50,
//                                         "iconName": "fas fa-user-shield",
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 135,
//                                     "fechaModificacion": "2025-07-18T14:01:41.733Z",
//                                     "fechaCreacion": "2025-07-18T14:01:41.733Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 52,
//                                         "nombreMenu": "Mnt Indicadores KPI",
//                                         "uri": "/mantencion-indicadores-kpi",
//                                         "idMenuPadre": 51,
//                                         "fechaCreacion": "2025-07-18T14:01:41.726Z",
//                                         "fechaModificacion": "2025-07-18T14:01:41.726Z",
//                                         "orden": 10,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 136,
//                                     "fechaModificacion": "2025-07-18T14:01:41.733Z",
//                                     "fechaCreacion": "2025-07-18T14:01:41.733Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 53,
//                                         "nombreMenu": "Control Acceso KPI",
//                                         "uri": "/control-acceso-kpi",
//                                         "idMenuPadre": 51,
//                                         "fechaCreacion": "2025-07-18T14:01:41.726Z",
//                                         "fechaModificacion": "2025-07-18T14:01:41.726Z",
//                                         "orden": 20,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 }
//                             ],
//                             "idRolTipo": {
//                                 "id": 1,
//                                 "nombreTipo": "Menu",
//                                 "descripcion": "Permisos de menu para un rol",
//                                 "fechaModificacion": "2021-01-12T00:00:00.000Z",
//                                 "fechaCreacion": "2021-01-12T00:00:00.000Z"
//                             }
//                         }
//                     }
//                 ],
//                 "rolesPerfil": [
//                     {
//                         "id": 1,
//                         "fechaModificacion": "2022-01-12T00:00:00.000Z",
//                         "fechaCreacion": "2022-01-12T00:00:00.000Z",
//                         "modifiedByIdUsr": 1,
//                         "createdByIdUsr": 1,
//                         "estado": true,
//                         "idRol": {
//                             "id": 1,
//                             "nombreRol": "Todos los Menus",
//                             "fechaCreacion": "2022-01-12T00:00:00.000Z",
//                             "fechaModificacion": "2022-01-25T18:31:30.535Z",
//                             "descripcionRol": "Acceso a todos los menus",
//                             "estado": true,
//                             "createdBy": 1,
//                             "modifiedBy": 1,
//                             "rolMenus": [
//                                 {
//                                     "id": 1,
//                                     "fechaModificacion": "2022-03-04T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-04T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 2,
//                                         "nombreMenu": "Forms. de Absentismos",
//                                         "uri": "",
//                                         "idMenuPadre": 5,
//                                         "fechaCreacion": "2022-02-02T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-28T11:47:05.578Z",
//                                         "orden": 14,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 2,
//                                     "fechaModificacion": "2022-03-04T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-04T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 3,
//                                         "nombreMenu": "Absentismos",
//                                         "uri": "/absentismos",
//                                         "idMenuPadre": 2,
//                                         "fechaCreacion": "2022-01-11T22:06:36.873Z",
//                                         "fechaModificacion": "2022-02-28T11:48:34.458Z",
//                                         "orden": 1,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 3,
//                                     "fechaModificacion": "2022-03-04T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-04T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 4,
//                                         "nombreMenu": "Vacaciones",
//                                         "uri": "/vacaciones",
//                                         "idMenuPadre": 2,
//                                         "fechaCreacion": "2022-01-11T22:06:36.876Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.876Z",
//                                         "orden": 2,
//                                         "iconName": null,
//                                         "estado": false
//                                     }
//                                 },
//                                 {
//                                     "id": 4,
//                                     "fechaModificacion": "2022-03-04T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-04T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 42,
//                                         "nombreMenu": "Forms. de Absentismos",
//                                         "uri": "",
//                                         "idMenuPadre": 34,
//                                         "fechaCreacion": "2022-02-02T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-28T11:47:05.578Z",
//                                         "orden": 8,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 5,
//                                     "fechaModificacion": "2022-01-12T21:04:51.606Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.606Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 9,
//                                         "nombreMenu": "Mantención de Colaboradores",
//                                         "uri": "/colaboradores/interno",
//                                         "idMenuPadre": 5,
//                                         "fechaCreacion": "2022-01-11T22:06:36.836Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.836Z",
//                                         "orden": 1,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 6,
//                                     "fechaModificacion": "2022-01-12T21:04:51.626Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.626Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 10,
//                                         "nombreMenu": "Reportes Personal Externo",
//                                         "uri": "/reportes",
//                                         "idMenuPadre": 5,
//                                         "fechaCreacion": "2022-01-11T22:06:36.853Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.853Z",
//                                         "orden": 11,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 7,
//                                     "fechaModificacion": "2022-01-12T21:04:51.630Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.630Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 11,
//                                         "nombreMenu": "Cargas Masivas",
//                                         "uri": "/cargasmasivas",
//                                         "idMenuPadre": 5,
//                                         "fechaCreacion": "2022-01-11T22:06:36.860Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.860Z",
//                                         "orden": 6,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 8,
//                                     "fechaModificacion": "2022-01-12T21:04:51.633Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.633Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 12,
//                                         "nombreMenu": "Recepción de Documentos",
//                                         "uri": "/recepcionDocumentos",
//                                         "idMenuPadre": 5,
//                                         "fechaCreacion": "2022-01-11T22:06:36.860Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.860Z",
//                                         "orden": 8,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 9,
//                                     "fechaModificacion": "2022-01-12T21:04:51.636Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.636Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 13,
//                                         "nombreMenu": "Consulta de Documentos",
//                                         "uri": "/consultaDocumentos",
//                                         "idMenuPadre": 5,
//                                         "fechaCreacion": "2022-01-11T22:06:36.863Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.863Z",
//                                         "orden": 9,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 10,
//                                     "fechaModificacion": "2022-01-12T21:04:51.640Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.640Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 14,
//                                         "nombreMenu": "Consulta de documentos Pilar",
//                                         "uri": "/consultaDocumentosPilar",
//                                         "idMenuPadre": 5,
//                                         "fechaCreacion": "2022-01-11T22:06:36.870Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.870Z",
//                                         "orden": 12,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 11,
//                                     "fechaModificacion": "2022-01-12T21:04:51.643Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.643Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 15,
//                                         "nombreMenu": "Reporte de planta",
//                                         "uri": "/reportesPlanta",
//                                         "idMenuPadre": 5,
//                                         "fechaCreacion": "2022-01-11T22:06:36.870Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.870Z",
//                                         "orden": 4,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 12,
//                                     "fechaModificacion": "2022-01-12T21:04:51.646Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.646Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 16,
//                                         "nombreMenu": "Absentismos",
//                                         "uri": "/absentismos",
//                                         "idMenuPadre": 42,
//                                         "fechaCreacion": "2022-01-11T22:06:36.873Z",
//                                         "fechaModificacion": "2022-02-28T11:48:34.458Z",
//                                         "orden": 8,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 13,
//                                     "fechaModificacion": "2022-01-12T21:04:51.650Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.650Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 17,
//                                         "nombreMenu": "Vacaciones",
//                                         "uri": "/vacaciones",
//                                         "idMenuPadre": 42,
//                                         "fechaCreacion": "2022-01-11T22:06:36.876Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.876Z",
//                                         "orden": 9,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 14,
//                                     "fechaModificacion": "2022-01-12T21:04:51.653Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.653Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 18,
//                                         "nombreMenu": "Consulta Colaboradores",
//                                         "uri": "/consultaColaboradores",
//                                         "idMenuPadre": 5,
//                                         "fechaCreacion": "2022-01-11T22:06:36.880Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.880Z",
//                                         "orden": 10,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 15,
//                                     "fechaModificacion": "2022-01-12T21:04:51.656Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.656Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 19,
//                                         "nombreMenu": "Mantención Personal Externo",
//                                         "uri": "/colaboradores/externo",
//                                         "idMenuPadre": 5,
//                                         "fechaCreacion": "2022-01-11T22:06:36.883Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.883Z",
//                                         "orden": 2,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 16,
//                                     "fechaModificacion": "2022-01-12T21:04:51.660Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.660Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 20,
//                                         "nombreMenu": "Casilleros",
//                                         "uri": "",
//                                         "idMenuPadre": 5,
//                                         "fechaCreacion": "2022-01-11T22:06:36.886Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.886Z",
//                                         "orden": 3,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 17,
//                                     "fechaModificacion": "2022-01-12T21:04:51.663Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.663Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 21,
//                                         "nombreMenu": "Cargos",
//                                         "uri": "/cargos",
//                                         "idMenuPadre": 6,
//                                         "fechaCreacion": "2022-01-11T22:06:36.890Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.890Z",
//                                         "orden": 3,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 18,
//                                     "fechaModificacion": "2022-01-12T21:04:51.666Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.666Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 22,
//                                         "nombreMenu": "Tipo de contratos",
//                                         "uri": "/tipoContratos",
//                                         "idMenuPadre": 6,
//                                         "fechaCreacion": "2022-01-11T22:06:36.890Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.890Z",
//                                         "orden": 9,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 19,
//                                     "fechaModificacion": "2022-01-12T21:04:51.670Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.670Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 23,
//                                         "nombreMenu": "Centros de distribución",
//                                         "uri": "/centroDistribuciones",
//                                         "idMenuPadre": 6,
//                                         "fechaCreacion": "2022-01-11T22:06:36.893Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.893Z",
//                                         "orden": 2,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 20,
//                                     "fechaModificacion": "2022-01-12T21:04:51.670Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.670Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 24,
//                                         "nombreMenu": "Empresas",
//                                         "uri": "/empresas",
//                                         "idMenuPadre": 6,
//                                         "fechaCreacion": "2022-01-11T22:06:36.896Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.896Z",
//                                         "orden": 6,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 21,
//                                     "fechaModificacion": "2022-01-12T21:04:51.673Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.673Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 25,
//                                         "nombreMenu": "Movilizaciones",
//                                         "uri": "/movilizaciones",
//                                         "idMenuPadre": 6,
//                                         "fechaCreacion": "2022-01-11T22:06:36.900Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.900Z",
//                                         "orden": 8,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 23,
//                                     "fechaModificacion": "2022-01-12T21:04:51.680Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.680Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 27,
//                                         "nombreMenu": "Géneros",
//                                         "uri": "/generos",
//                                         "idMenuPadre": 6,
//                                         "fechaCreacion": "2022-01-11T22:06:36.906Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.906Z",
//                                         "orden": 7,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 24,
//                                     "fechaModificacion": "2022-01-12T21:04:51.683Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.683Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 28,
//                                         "nombreMenu": "Áreas",
//                                         "uri": "/areas",
//                                         "idMenuPadre": 6,
//                                         "fechaCreacion": "2022-01-11T22:06:36.910Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.910Z",
//                                         "orden": 1,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 25,
//                                     "fechaModificacion": "2022-01-12T21:04:51.686Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.686Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 29,
//                                         "nombreMenu": "Casilleros",
//                                         "uri": "/Casilleros",
//                                         "idMenuPadre": 6,
//                                         "fechaCreacion": "2022-01-11T22:06:36.913Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.913Z",
//                                         "orden": 4,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 26,
//                                     "fechaModificacion": "2022-01-12T21:04:51.690Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.690Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 30,
//                                         "nombreMenu": "Códigos Sap",
//                                         "uri": "/codigosSap",
//                                         "idMenuPadre": 6,
//                                         "fechaCreacion": "2022-01-11T22:06:36.916Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.916Z",
//                                         "orden": 5,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 27,
//                                     "fechaModificacion": "2022-01-12T21:04:51.693Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.693Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 31,
//                                         "nombreMenu": "Tipos de Absentismos",
//                                         "uri": "/tiposAbsentismos",
//                                         "idMenuPadre": 6,
//                                         "fechaCreacion": "2022-01-11T22:06:36.916Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.916Z",
//                                         "orden": 11,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 28,
//                                     "fechaModificacion": "2022-01-12T21:04:51.696Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.696Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 32,
//                                         "nombreMenu": "Tipo de Vacaciones",
//                                         "uri": "/tiposVacaciones",
//                                         "idMenuPadre": 6,
//                                         "fechaCreacion": "2022-01-11T22:06:36.920Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.920Z",
//                                         "orden": 10,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 29,
//                                     "fechaModificacion": "2022-01-12T21:04:51.696Z",
//                                     "fechaCreacion": "2022-01-12T21:04:51.696Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 33,
//                                         "nombreMenu": "Admin. Equipos",
//                                         "uri": "/equipos",
//                                         "idMenuPadre": 7,
//                                         "fechaCreacion": "2022-01-11T22:06:36.923Z",
//                                         "fechaModificacion": "2022-01-11T22:06:36.923Z",
//                                         "orden": 1,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 50,
//                                     "fechaModificacion": "2022-03-04T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-04T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 5,
//                                         "nombreMenu": "Recursos Humanos",
//                                         "uri": "",
//                                         "idMenuPadre": null,
//                                         "fechaCreacion": "2022-01-11T21:59:43.250Z",
//                                         "fechaModificacion": "2022-01-11T21:59:43.250Z",
//                                         "orden": 30,
//                                         "iconName": "far fa-user",
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 51,
//                                     "fechaModificacion": "2022-03-04T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-04T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 6,
//                                         "nombreMenu": "Mantenedores",
//                                         "uri": "",
//                                         "idMenuPadre": null,
//                                         "fechaCreacion": "2022-01-11T21:59:43.270Z",
//                                         "fechaModificacion": "2022-01-11T21:59:43.270Z",
//                                         "orden": 110,
//                                         "iconName": "fas fa-tasks",
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 52,
//                                     "fechaModificacion": "2022-03-04T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-04T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 7,
//                                         "nombreMenu": "Admin. Personal",
//                                         "uri": "",
//                                         "idMenuPadre": null,
//                                         "fechaCreacion": "2022-01-11T21:59:43.273Z",
//                                         "fechaModificacion": "2022-01-11T21:59:43.273Z",
//                                         "orden": 90,
//                                         "iconName": "fas fa-user-cog",
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 53,
//                                     "fechaModificacion": "2022-03-04T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-04T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 8,
//                                         "nombreMenu": "Admin. Plataforma",
//                                         "uri": "",
//                                         "idMenuPadre": null,
//                                         "fechaCreacion": "2022-01-11T21:59:43.273Z",
//                                         "fechaModificacion": "2022-01-11T21:59:43.273Z",
//                                         "orden": 100,
//                                         "iconName": "fas fa-user-shield",
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 54,
//                                     "fechaModificacion": "2022-03-04T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-04T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 34,
//                                         "nombreMenu": "Repositorio de Datos",
//                                         "uri": "",
//                                         "idMenuPadre": null,
//                                         "fechaCreacion": "2022-01-31T13:27:33.490Z",
//                                         "fechaModificacion": "2022-01-31T13:27:33.490Z",
//                                         "orden": 40,
//                                         "iconName": "fas fa-database",
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 57,
//                                     "fechaModificacion": "2022-03-04T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-04T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 38,
//                                         "nombreMenu": "Asociar Usuario de GLS",
//                                         "uri": "/usuarioGLS",
//                                         "idMenuPadre": 34,
//                                         "fechaCreacion": "2022-01-31T13:34:43.933Z",
//                                         "fechaModificacion": "2022-01-31T13:34:43.933Z",
//                                         "orden": 4,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 65,
//                                     "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                     "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 45,
//                                         "nombreMenu": "Desarrollo",
//                                         "uri": "",
//                                         "idMenuPadre": null,
//                                         "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                         "orden": 10,
//                                         "iconName": "fas fa-box-open",
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 67,
//                                     "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                     "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 47,
//                                         "nombreMenu": "Supervisor",
//                                         "uri": "",
//                                         "idMenuPadre": null,
//                                         "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                         "orden": 80,
//                                         "iconName": "fab fa-rev",
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 68,
//                                     "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                     "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 48,
//                                         "nombreMenu": "Roles",
//                                         "uri": "/roles",
//                                         "idMenuPadre": 8,
//                                         "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                         "orden": 10,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 69,
//                                     "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                     "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 49,
//                                         "nombreMenu": "Perfiles",
//                                         "uri": "/perfiles",
//                                         "idMenuPadre": 8,
//                                         "fechaCreacion": "2022-02-10T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                         "orden": 20,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 70,
//                                     "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                     "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 50,
//                                         "nombreMenu": "Usuarios",
//                                         "uri": "/usuarios",
//                                         "idMenuPadre": 8,
//                                         "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                         "orden": 30,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 72,
//                                     "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                     "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 56,
//                                         "nombreMenu": "Mnt.Sectores CD",
//                                         "uri": "/mantencionSectores",
//                                         "idMenuPadre": 45,
//                                         "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                         "orden": 10,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 73,
//                                     "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                     "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 58,
//                                         "nombreMenu": "Consulta Documentos",
//                                         "uri": "/consultaDocumentos",
//                                         "idMenuPadre": 47,
//                                         "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                         "orden": 10,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 74,
//                                     "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                     "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 59,
//                                         "nombreMenu": "Consulta Colaborador",
//                                         "uri": "/consultaColaboradores",
//                                         "idMenuPadre": 47,
//                                         "fechaCreacion": "2022-02-18T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-18T00:00:00.000Z",
//                                         "orden": 20,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 75,
//                                     "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                     "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 60,
//                                         "nombreMenu": "Consulta Documentos Finalizados",
//                                         "uri": "/consultaDocumentos",
//                                         "idMenuPadre": 47,
//                                         "fechaCreacion": "2022-02-18T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-18T00:00:00.000Z",
//                                         "orden": 30,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 76,
//                                     "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                     "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 61,
//                                         "nombreMenu": "Consulta Documentos Pilar",
//                                         "uri": "/consultaDocumentosPilar",
//                                         "idMenuPadre": 47,
//                                         "fechaCreacion": "2022-02-18T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-18T00:00:00.000Z",
//                                         "orden": 40,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 77,
//                                     "fechaModificacion": "2022-02-11T00:00:00.000Z",
//                                     "fechaCreacion": "2022-02-11T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 62,
//                                         "nombreMenu": "Mantencion Personal Externo",
//                                         "uri": "/colaboradores/externo",
//                                         "idMenuPadre": 47,
//                                         "fechaCreacion": "2022-02-18T00:00:00.000Z",
//                                         "fechaModificacion": "2022-02-18T00:00:00.000Z",
//                                         "orden": 50,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 84,
//                                     "fechaModificacion": "2022-03-14T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-14T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 67,
//                                         "nombreMenu": "Casilla colaborador",
//                                         "uri": "/casilleros-colaboradores",
//                                         "idMenuPadre": 20,
//                                         "fechaCreacion": "2022-03-01T00:00:00.000Z",
//                                         "fechaModificacion": "2022-03-01T00:00:00.000Z",
//                                         "orden": 2,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 85,
//                                     "fechaModificacion": "2022-03-04T00:00:00.000Z",
//                                     "fechaCreacion": "2022-03-04T00:00:00.000Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 70,
//                                         "nombreMenu": "Mnt de Casilleros",
//                                         "uri": "/Casilleros",
//                                         "idMenuPadre": 20,
//                                         "fechaCreacion": "2022-03-01T00:00:00.000Z",
//                                         "fechaModificacion": "2022-03-01T00:00:00.000Z",
//                                         "orden": 1,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 134,
//                                     "fechaModificacion": "2025-07-18T14:01:41.733Z",
//                                     "fechaCreacion": "2025-07-18T14:01:41.733Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 51,
//                                         "nombreMenu": "ScoreCard y Kpi",
//                                         "uri": "",
//                                         "idMenuPadre": null,
//                                         "fechaCreacion": "2025-07-18T14:01:41.726Z",
//                                         "fechaModificacion": "2025-07-18T14:01:41.726Z",
//                                         "orden": 50,
//                                         "iconName": "fas fa-user-shield",
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 135,
//                                     "fechaModificacion": "2025-07-18T14:01:41.733Z",
//                                     "fechaCreacion": "2025-07-18T14:01:41.733Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 52,
//                                         "nombreMenu": "Mnt Indicadores KPI",
//                                         "uri": "/mantencion-indicadores-kpi",
//                                         "idMenuPadre": 51,
//                                         "fechaCreacion": "2025-07-18T14:01:41.726Z",
//                                         "fechaModificacion": "2025-07-18T14:01:41.726Z",
//                                         "orden": 10,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 },
//                                 {
//                                     "id": 136,
//                                     "fechaModificacion": "2025-07-18T14:01:41.733Z",
//                                     "fechaCreacion": "2025-07-18T14:01:41.733Z",
//                                     "createdBy": 1,
//                                     "idMenu": {
//                                         "id": 53,
//                                         "nombreMenu": "Control Acceso KPI",
//                                         "uri": "/control-acceso-kpi",
//                                         "idMenuPadre": 51,
//                                         "fechaCreacion": "2025-07-18T14:01:41.726Z",
//                                         "fechaModificacion": "2025-07-18T14:01:41.726Z",
//                                         "orden": 20,
//                                         "iconName": null,
//                                         "estado": true
//                                     }
//                                 }
//                             ],
//                             "idRolTipo": {
//                                 "id": 1,
//                                 "nombreTipo": "Menu",
//                                 "descripcion": "Permisos de menu para un rol",
//                                 "fechaModificacion": "2021-01-12T00:00:00.000Z",
//                                 "fechaCreacion": "2021-01-12T00:00:00.000Z"
//                             }
//                         }
//                     }
//                 ]
//             },
//             "opcionesMenus": [
//                 {
//                     "id": 45,
//                     "nombreMenu": "Desarrollo",
//                     "uri": "",
//                     "orden": 10,
//                     "iconName": "fas fa-box-open",
//                     "SubMenus": [
//                         {
//                             "id": 56,
//                             "nombreMenu": "Mnt.Sectores CD",
//                             "uri": "/mantencionSectores",
//                             "orden": 10,
//                             "iconName": null,
//                             "SubMenus": []
//                         }
//                     ]
//                 },
//                 {
//                     "id": 5,
//                     "nombreMenu": "Recursos Humanos",
//                     "uri": "",
//                     "orden": 30,
//                     "iconName": "far fa-user",
//                     "SubMenus": [
//                         {
//                             "id": 9,
//                             "nombreMenu": "Mantención de Colaboradores",
//                             "uri": "/colaboradores/interno",
//                             "orden": 1,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 19,
//                             "nombreMenu": "Mantención Personal Externo",
//                             "uri": "/colaboradores/externo",
//                             "orden": 2,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 20,
//                             "nombreMenu": "Casilleros",
//                             "uri": "",
//                             "orden": 3,
//                             "iconName": null,
//                             "SubMenus": [
//                                 {
//                                     "id": 70,
//                                     "nombreMenu": "Mnt de Casilleros",
//                                     "uri": "/Casilleros",
//                                     "orden": 1,
//                                     "iconName": null,
//                                     "SubMenus": []
//                                 },
//                                 {
//                                     "id": 67,
//                                     "nombreMenu": "Casilla colaborador",
//                                     "uri": "/casilleros-colaboradores",
//                                     "orden": 2,
//                                     "iconName": null,
//                                     "SubMenus": []
//                                 }
//                             ]
//                         },
//                         {
//                             "id": 15,
//                             "nombreMenu": "Reporte de planta",
//                             "uri": "/reportesPlanta",
//                             "orden": 4,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 11,
//                             "nombreMenu": "Cargas Masivas",
//                             "uri": "/cargasmasivas",
//                             "orden": 6,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 12,
//                             "nombreMenu": "Recepción de Documentos",
//                             "uri": "/recepcionDocumentos",
//                             "orden": 8,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 13,
//                             "nombreMenu": "Consulta de Documentos",
//                             "uri": "/consultaDocumentos",
//                             "orden": 9,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 18,
//                             "nombreMenu": "Consulta Colaboradores",
//                             "uri": "/consultaColaboradores",
//                             "orden": 10,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 10,
//                             "nombreMenu": "Reportes Personal Externo",
//                             "uri": "/reportes",
//                             "orden": 11,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 14,
//                             "nombreMenu": "Consulta de documentos Pilar",
//                             "uri": "/consultaDocumentosPilar",
//                             "orden": 12,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 2,
//                             "nombreMenu": "Forms. de Absentismos",
//                             "uri": "",
//                             "orden": 14,
//                             "iconName": null,
//                             "SubMenus": [
//                                 {
//                                     "id": 3,
//                                     "nombreMenu": "Absentismos",
//                                     "uri": "/absentismos",
//                                     "orden": 1,
//                                     "iconName": null,
//                                     "SubMenus": []
//                                 }
//                             ]
//                         }
//                     ]
//                 },
//                 {
//                     "id": 34,
//                     "nombreMenu": "Repositorio de Datos",
//                     "uri": "",
//                     "orden": 40,
//                     "iconName": "fas fa-database",
//                     "SubMenus": [
//                         {
//                             "id": 38,
//                             "nombreMenu": "Asociar Usuario de GLS",
//                             "uri": "/usuarioGLS",
//                             "orden": 4,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 42,
//                             "nombreMenu": "Forms. de Absentismos",
//                             "uri": "",
//                             "orden": 8,
//                             "iconName": null,
//                             "SubMenus": [
//                                 {
//                                     "id": 16,
//                                     "nombreMenu": "Absentismos",
//                                     "uri": "/absentismos",
//                                     "orden": 8,
//                                     "iconName": null,
//                                     "SubMenus": []
//                                 },
//                                 {
//                                     "id": 17,
//                                     "nombreMenu": "Vacaciones",
//                                     "uri": "/vacaciones",
//                                     "orden": 9,
//                                     "iconName": null,
//                                     "SubMenus": []
//                                 }
//                             ]
//                         }
//                     ]
//                 },
//                 {
//                     "id": 51,
//                     "nombreMenu": "ScoreCard y Kpi",
//                     "uri": "",
//                     "orden": 50,
//                     "iconName": "fas fa-user-shield",
//                     "SubMenus": [
//                         {
//                             "id": 52,
//                             "nombreMenu": "Mnt Indicadores KPI",
//                             "uri": "/mantencion-indicadores-kpi",
//                             "orden": 10,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 53,
//                             "nombreMenu": "Control Acceso KPI",
//                             "uri": "/control-acceso-kpi",
//                             "orden": 20,
//                             "iconName": null,
//                             "SubMenus": []
//                         }
//                     ]
//                 },
//                 {
//                     "id": 47,
//                     "nombreMenu": "Supervisor",
//                     "uri": "",
//                     "orden": 80,
//                     "iconName": "fab fa-rev",
//                     "SubMenus": [
//                         {
//                             "id": 58,
//                             "nombreMenu": "Consulta Documentos",
//                             "uri": "/consultaDocumentos",
//                             "orden": 10,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 59,
//                             "nombreMenu": "Consulta Colaborador",
//                             "uri": "/consultaColaboradores",
//                             "orden": 20,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 60,
//                             "nombreMenu": "Consulta Documentos Finalizados",
//                             "uri": "/consultaDocumentos",
//                             "orden": 30,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 61,
//                             "nombreMenu": "Consulta Documentos Pilar",
//                             "uri": "/consultaDocumentosPilar",
//                             "orden": 40,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 62,
//                             "nombreMenu": "Mantencion Personal Externo",
//                             "uri": "/colaboradores/externo",
//                             "orden": 50,
//                             "iconName": null,
//                             "SubMenus": []
//                         }
//                     ]
//                 },
//                 {
//                     "id": 7,
//                     "nombreMenu": "Admin. Personal",
//                     "uri": "",
//                     "orden": 90,
//                     "iconName": "fas fa-user-cog",
//                     "SubMenus": [
//                         {
//                             "id": 33,
//                             "nombreMenu": "Admin. Equipos",
//                             "uri": "/equipos",
//                             "orden": 1,
//                             "iconName": null,
//                             "SubMenus": []
//                         }
//                     ]
//                 },
//                 {
//                     "id": 8,
//                     "nombreMenu": "Admin. Plataforma",
//                     "uri": "",
//                     "orden": 100,
//                     "iconName": "fas fa-user-shield",
//                     "SubMenus": [
//                         {
//                             "id": 48,
//                             "nombreMenu": "Roles",
//                             "uri": "/roles",
//                             "orden": 10,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 49,
//                             "nombreMenu": "Perfiles",
//                             "uri": "/perfiles",
//                             "orden": 20,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 50,
//                             "nombreMenu": "Usuarios",
//                             "uri": "/usuarios",
//                             "orden": 30,
//                             "iconName": null,
//                             "SubMenus": []
//                         }
//                     ]
//                 },
//                 {
//                     "id": 6,
//                     "nombreMenu": "Mantenedores",
//                     "uri": "",
//                     "orden": 110,
//                     "iconName": "fas fa-tasks",
//                     "SubMenus": [
//                         {
//                             "id": 28,
//                             "nombreMenu": "Áreas",
//                             "uri": "/areas",
//                             "orden": 1,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 23,
//                             "nombreMenu": "Centros de distribución",
//                             "uri": "/centroDistribuciones",
//                             "orden": 2,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 21,
//                             "nombreMenu": "Cargos",
//                             "uri": "/cargos",
//                             "orden": 3,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 29,
//                             "nombreMenu": "Casilleros",
//                             "uri": "/Casilleros",
//                             "orden": 4,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 30,
//                             "nombreMenu": "Códigos Sap",
//                             "uri": "/codigosSap",
//                             "orden": 5,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 24,
//                             "nombreMenu": "Empresas",
//                             "uri": "/empresas",
//                             "orden": 6,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 27,
//                             "nombreMenu": "Géneros",
//                             "uri": "/generos",
//                             "orden": 7,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 25,
//                             "nombreMenu": "Movilizaciones",
//                             "uri": "/movilizaciones",
//                             "orden": 8,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 22,
//                             "nombreMenu": "Tipo de contratos",
//                             "uri": "/tipoContratos",
//                             "orden": 9,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 32,
//                             "nombreMenu": "Tipo de Vacaciones",
//                             "uri": "/tiposVacaciones",
//                             "orden": 10,
//                             "iconName": null,
//                             "SubMenus": []
//                         },
//                         {
//                             "id": 31,
//                             "nombreMenu": "Tipos de Absentismos",
//                             "uri": "/tiposAbsentismos",
//                             "orden": 11,
//                             "iconName": null,
//                             "SubMenus": []
//                         }
//                     ]
//                 }
//             ],
//             "restriccionData": false,
//             "menuIds": [
//                 2,
//                 3,
//                 4,
//                 42,
//                 9,
//                 10,
//                 11,
//                 12,
//                 13,
//                 14,
//                 15,
//                 16,
//                 17,
//                 18,
//                 19,
//                 20,
//                 21,
//                 22,
//                 23,
//                 24,
//                 25,
//                 27,
//                 28,
//                 29,
//                 30,
//                 31,
//                 32,
//                 33,
//                 5,
//                 6,
//                 7,
//                 8,
//                 34,
//                 38,
//                 45,
//                 47,
//                 48,
//                 49,
//                 50,
//                 56,
//                 58,
//                 59,
//                 60,
//                 61,
//                 62,
//                 67,
//                 70,
//                 51,
//                 52,
//                 53
//             ]
//         }
//     },
//     "status": 200,
//     "statusText": "OK",
//     "headers": {
//         "content-length": "41617",
//         "content-type": "application/json; charset=utf-8"
//     },
//     "config": {
//         "transitional": {
//             "silentJSONParsing": true,
//             "forcedJSONParsing": true,
//             "clarifyTimeoutError": false
//         },
//         "transformRequest": [
//             null
//         ],
//         "transformResponse": [
//             null
//         ],
//         "timeout": 0,
//         "xsrfCookieName": "XSRF-TOKEN",
//         "xsrfHeaderName": "X-XSRF-TOKEN",
//         "maxContentLength": -1,
//         "maxBodyLength": -1,
//         "headers": {
//             "Accept": "application/json, text/plain, */*",
//             "Content-Type": "application/json"
//         },
//         "baseURL": "http://localhost:3080/api/v1",
//         "method": "post",
//         "url": "/login",
//         "data": "{\"uniqueId\":\"wm-IdentificationNumber\",\"name\":\"Sergio\",\"username\":\"username\",\"mail\":\"mail\",\"userGroup\":[\"metallica\"],\"cargo\":\"data.title\"}"
//     },
//     "request": {}
// }