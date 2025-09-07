import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice"

const store = configureStore({
    reducer: {
        cart: cartReducer
    }
})

export type RootState = ReturnType<typeof store.getState>;
export type AddDispath = typeof store.dispatch;
export default store;
