import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { authThunk } from "../../features/auth/authThunks";
import type { LoginResponse } from "../../features/auth/auth.model";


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

    }, extraReducers : (builder) => {
        builder.addCase(authThunk.fulfilled, (state, action) => {
            state.loginResponse = action.payload;
        });
    }
})

// export const { setToken, clearToken } = authSlice.actions;
export default authSlice.reducer;

