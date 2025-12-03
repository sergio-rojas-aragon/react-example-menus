import { createAsyncThunk } from "@reduxjs/toolkit";
import { authService }  from "../../modules/auth/api/auth.service";
import { AuthMapper } from "./auth.mapper";
import type { LoginCredentials } from "./auth.model";


export const authThunk = createAsyncThunk(
    "auth/login",
    async ( credentials : LoginCredentials ,thunkAPI ) => {
        //try {

            console.log("authThunk");
            // llamada a la api
            const data = await authService(credentials);
            
            // obtengo los datos parseados
            const login = AuthMapper(data);

            return login;
        // } catch (error) {
            
        // }
    }

);

