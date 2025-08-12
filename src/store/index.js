import { configureStore } from "@reduxjs/toolkit";
import  userReducer  from "./user_Slice.js";

export const store = configureStore({
    reducer: {
        user: userReducer,
    }
})