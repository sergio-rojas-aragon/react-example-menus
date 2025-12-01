import { configureStore } from "@reduxjs/toolkit";
import { authSlice } from "./auth/auth-slice";
import {persistReducer} from "redux-persist";
import rootReducer from "./rootReducer";
import storage from "redux-persist/lib/storage";
import { persistStore } from "redux-persist";
// import authReducer, { setToken } from "./auth/auth-slice";


const persistConfig = {
    key : 'root',
    storage,
    whitelist : [ 'auth' ] 
}

const persistedReducer = persistReducer( persistConfig, rootReducer);


export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) => 
        getDefaultMiddleware({ serializableCheck: false, })
});


// export const store = configureStore({
//     reducer: {
//         auth: authSlice.reducer
//     }
// });

export const persistor = persistStore(store);

// export type RootState = ReturnType<typeof store.getState>;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

