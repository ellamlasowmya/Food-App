// Import configureStore from Redux Toolkit
import { configureStore} from "@reduxjs/toolkit";

// Import cart reducer
import cartReducer from "./CartSlice";

// Create Redux store
const store=configureStore({
    reducer:{
        // Add cart reducer to the store
        cart:cartReducer,
}
});

// Export the store
export default store;