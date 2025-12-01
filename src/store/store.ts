import { configureStore } from "@reduxjs/toolkit";
import { authSlice } from "./auth/auth-slice";
// import authReducer, { setToken } from "./auth/auth-slice";


export const store = configureStore({
    reducer: {
        auth: authSlice.reducer
    }
});


// // // rehidratacion
// // const token = localStorage.getItem("auth_token");
// // if(token){
// //     store.dispatch(setToken(token));
// // }

// export type RootState = ReturnType<typeof store.getState>;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

