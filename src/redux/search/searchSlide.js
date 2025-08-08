import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchSearchResult = createAsyncThunk('search/fetchSearchResult', async (query) => {
    try {
        const data = await fetch(`https://dummyjson.com/products/search?q=${query}`)
        return data.json() //action.payload
    }
    catch(error) {
        return null
    }

})

const searchSlide = createSlice({
    name: 'search',
    initialState: {
        searchResult: [],
        total: 0,
        loading: false,
        error: null
    },
    reducers: [],
    extraReducers: (builder)=>{
        builder
        .addCase(fetchSearchResult.pending, (state)=>{
            state.loading = true
            state.error = null //nói chung là reset mọi thứ lại từ đầu
            
        })
        .addCase(fetchSearchResult.fulfilled, (state, action)=>{
            state.loading = false
            state.error = null
            state.searchResult = action.payload.products
            state.total = action.payload.total
            
        })
        .addCase(fetchSearchResult.rejected, (state, action)=>{
            state.loading = false
            state.error = action.error.message
        })
    }
})

export default searchSlide.reducer