import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

//tải cartLít từ localStorage về
const loadCartFromLocalStorage = () => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : { cartList: [], totalPrices: 0 };
};

// lưu giỏ hàng vào localStorage
const saveCartToLocalStorage = (cartState) => {
    localStorage.setItem("cart", JSON.stringify(cartState));
};

//
export const fetchUserCart = createAsyncThunk('cart/fetchUserCart', async (idUser) => {
    try {
        //do dummy json không có api hỗ trợ lấy cart từ accessToken nên mình lấy idUser thay vô
        const userLoginInfo = JSON.parse(localStorage.getItem('userLoginInfo'))
        
        
        if (userLoginInfo.accessToken) {
            const data = await fetch(`https://dummyjson.com/users/${idUser}/carts`)
            const result = await data.json()
            
            
            return result.carts[0].products
        }
        return null
    }
    catch (error) {
        return null
    }
})

const cartSlide = createSlice({
    name: 'cart',
    initialState: loadCartFromLocalStorage(),
    reducers: {
        //thêm 1 mặt hàng
        addItem(state, action) {
            const item = action.payload
            //trả về undefined nếu không tìm thấy
            //trả về reference vào item ở vị trí đó 
            const itemToAdd = state.cartList.find(itemInCartList => itemInCartList.id === item.id)
            if (itemToAdd) {
                itemToAdd.quantity++
            }
            else {
                item.quantity = 1
                state.cartList.push(item)
            }
            //tính lại tổng tiền
            let tongTien = 0
            for (let i = 0; i < state.cartList.length; i++) {
                tongTien += state.cartList[i].price * state.cartList[i].quantity
                
            }
            state.totalPrices = tongTien
            saveCartToLocalStorage(state)
           
        },
        removeItem(state, action) {
            const item = action.payload
            const itemToRemove = state.cartList.find(itemInCartList => itemInCartList.id === item.id)
            if (itemToRemove) {
                //remove khỏi giỏ hàng
                state.cartList = state.cartList.filter(itemInCartList => itemInCartList.id !== itemToRemove.id)
                
            }
            //tính lại tổng tiền
            let tongTien = 0
            for (let i = 0; i < state.cartList.length; i++) {
                tongTien += state.cartList[i].price * state.cartList[i].quantity
            }
            state.totalPrices = tongTien
            saveCartToLocalStorage(state)

        },
        //tăng 1 đơn vị
        increaseQuantity(state, action) {
            const item = action.payload
            const itemToIncreaseQuantity = state.cartList.find(itemInCartList => itemInCartList.id === item.id)
            if (itemToIncreaseQuantity) {
                //tăng số lượng
                itemToIncreaseQuantity.quantity++                
            }
            //cập nhật lại tổng tiền
            let tongTien = 0
            for (let i = 0; i < state.cartList.length; i++) {
                tongTien += state.cartList[i].price * state.cartList[i].quantity
            }
            state.totalPrices = tongTien
            saveCartToLocalStorage(state)
          
        },
        //chỉ giảm 1 đơn vị 
        decreaseQuantity(state, action) {
            const item = action.payload
            const itemToDecreaseQuantity = state.cartList.find(itemInCartList => itemInCartList.id === item.id)
            if (itemToDecreaseQuantity) {
                //giảm số lượng
                //nếu số lượng = 0 thì xóa khỏi giỏ hàng luôn
                if (item.quantity == 0) {
                    //remove khỏi giỏ hàng
                    state.cartList = state.cartList.filter(itemInCartList => itemInCartList.id !== item.id)
                }
                else if (item.quantity > 0) {
                    //nếu số lượng > 0
                    itemToDecreaseQuantity.quantity--
                }
            }
            //tính lại tổg tiền 
            let tongTien = 0
            for (let i = 0; i < state.cartList.length; i++) {
                tongTien += state.cartList[i].price * state.cartList[i].quantity
            }
            state.totalPrices = tongTien
            saveCartToLocalStorage(state)
  
        },
        updateCart(state, action) {
            //dùng khi nhập số lượng trực tiếp
            const item = action.payload
            const itemToUpdate = state.cartList.find(itemInCartList => itemInCartList.id === item.id)
            if (itemToUpdate) {
                //remove khỏi giỏ hàng
                state.cartList = state.cartList.filter(itemInCartList => itemInCartList.id !== item.id)
                //thêm item vào giỏ hàng lại
                state.cartList.push(item)
                //tính tổng tiền sau khi thêm vào giỏ hàng lại
                let tongTien = 0
                for (let i = 0; i < state.cartList.length; i++) {
                    tongTien += state.cartList[i].price * state.cartList[i].quantity
                }
                state.totalPrices = tongTien

            }
            saveCartToLocalStorage(state)
           
        },
        removeAllTheItemInTheCart(state, action){
            state.cartList = []
            state.totalPrices = 0
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUserCart.pending, (state) => {
                
                
            })
            .addCase(fetchUserCart.fulfilled, (state, action) => {
                

                if (action.payload) {
                    const localCart = state.cartList
                    
                    const serverCart = action.payload
                    if (serverCart.length == 0) {
                        saveCartToLocalStorage(state)
                        return
                    } else {
                        //tạo bản sao, chứ không tạo reference tới serverCart
                        const mergeCart = [...serverCart]
                        for (let i = 0; i < localCart.length; i++) {
                            const isItemAvailable = serverCart.find(item => item.id === localCart[i].id)
                            if (isItemAvailable) {
                                isItemAvailable.quantity += localCart[i].quantity
                            }
                            else {
                                mergeCart.push(localCart[i])
                            }
                        }
                        state.cartList = mergeCart
                        //tính lại tổng tiền
                        let tongTien = 0
                        for (let i = 0; i < state.cartList.length; i++) {
                            tongTien += state.cartList[i].price * state.cartList[i].quantity
                        }
                        state.totalPrices = tongTien
                        
                        saveCartToLocalStorage(state)
                    }
                }
            })
            .addCase(fetchUserCart.rejected, (state, action) => {
                

            });
    }
})

export const { addItem, removeItem, increaseQuantity, decreaseQuantity, updateCart, removeAllTheItemInTheCart } = cartSlide.actions;

export default cartSlide.reducer