import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { authThunk } from "./auth.thunks";
import type { LoginResponse } from "./auth.model";


interface AuthState {
    loginResponse : LoginResponse | null;
}

const initialState : AuthState = {
    loginResponse: null,
}

export const authSlice = createSlice ({
    name: "auth",
    initialState,
    reducers : {
        logout: (state) => {
            state.loginResponse = null;
        },
    }, extraReducers : (builder) => {
        builder.addCase(authThunk.fulfilled, (state, action) => {
            state.loginResponse = action.payload;
        });
    }
})

export const { logout } = authSlice.actions;
export default authSlice.reducer;

