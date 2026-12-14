import { configureStore} from "@reduxjs/toolkit";
import Cart from "./CartSlice";


const store=configureStore({
    reducer:{
        Cart:Cart
}
});
export default store;