import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchCategory = createAsyncThunk('category/fetchCategory', async () => {
    try {
        const data = await fetch('https://dummyjson.com/products/categories/?delay=1000')
        return data.json() /// action.payload
    }
    catch (error) {
        return null
    }
})

const categorySlide = createSlice({
    name: 'category',
    initialState: {
        categoryList: [],
        loading: false,
        error: null
    },
    reducers: {}
    ,
    extraReducers: (builder) => {
        builder
            .addCase(fetchCategory.pending, (state) => {
                state.loading = true; // Handle pending state
                state.error = null;   // Clear previous error
               
            })
            .addCase(fetchCategory.fulfilled, (state, action) => {
                state.loading = false; // Handle fulfilled state
                state.categoryList = action.payload; // Update state with fetched data
               
               
            })
            .addCase(fetchCategory.rejected, (state, action) => {
                state.loading = false; // Handle rejected state
                state.error = action.error.message; // Set error message
  
            });
    }

})

export default categorySlide.reducer;