import {configureStore} from '@reduxjs/toolkit'
import categoryReducer from './category/categorySlide'
import cartReducer from './cart/cartSlide'
import searchReducer from './search/searchSlide'
import userReducer from './user/userSlide'
const store = configureStore({
    reducer: {
        category: categoryReducer,
        cart: cartReducer,
        search: searchReducer,
        user: userReducer
    }
})

export default store;