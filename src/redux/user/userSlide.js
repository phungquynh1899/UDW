import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchUser = createAsyncThunk('user/fetchUser', async ({usernameInput, passwordInput}) => {
    try {
       
        const data = await fetch(`https://dummyjson.com/user/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: usernameInput,
                password: passwordInput,
                expiresInMins: 30,
            })
        })
        const result = await data.json()
       
        if (result.accessToken) {
            //lưu vào localStorage để mỗi lần f5 không bị mất
            localStorage.setItem('userLoginInfo', JSON.stringify(result))
          
            return result
        } else {
           
            return null
        }

    }
    catch (error) {
        return null
    }
})


const userSlide = createSlice({
    name: 'user',
    initialState: {
        id: JSON.parse(localStorage.getItem('userLoginInfo'))?.id || null,
        username: JSON.parse(localStorage.getItem('userLoginInfo'))?.username || "",
        login: JSON.parse(localStorage.getItem('userLoginInfo'))?.username ? true : false,
        logout: JSON.parse(localStorage.getItem('userLoginInfo'))?.username ? false : true,

    },
    reducers: {
        logout(state, action){
            localStorage.removeItem('userLoginInfo')
            localStorage.removeItem('cart')
            state.login = false
            state.logout = true
            state.username = ''
            state.id = null
        }
    }
    ,
    extraReducers: (builder)=>{
        builder
        .addCase(fetchUser.pending, (state) => {
            state.login = false 
            state.logout = true;   
           
        })
        .addCase(fetchUser.fulfilled, (state, action) => {
            if(action.payload){
                state.login = true; 
                state.logout = false;
                state.id = action.payload.id
                state.username = action.payload.username

            }   
        })
        .addCase(fetchUser.rejected, (state, action) => {
            state.login = false; 
            state.logout = true;
           

        });
    }
})
export const { logout } = userSlide.actions

export default userSlide.reducer

