import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "@/redux/cartSlice";
import categoryReducer from "@/redux/categorySlice";
import productReducer from "@/redux/productSlice";
export const store = configureStore({
    reducer: {
        categories: categoryReducer,
        products:productReducer,
        cart:cartReducer
    }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;