import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


export type Category = {
    id: string;
    name: string;
    description?: string;
}

export const fetchCategories = createAsyncThunk(
    "categories/fetch",
    async (_, {rejectWithValue}) => {
        try {
            const response = await axios.get("https://acesoftech.co.in/API/ecom-demo/category-api.php/categories", )
            return response.data
        } catch (error) {
            if(axios.isAxiosError(error) && error.response) {
                return rejectWithValue(error.response.data)
            }
        }
    }


);

export const createCategory = createAsyncThunk(
    "categories/create",
    async (data: Category, { rejectWithValue}) => {
        try {
            const response = await axios.post(
                "https://acesoftech.co.in/API/ecom4/category-api.php/categories"
                ,data
            );
            return response.data;
        } catch (error) {
            if(axios.isAxiosError(error) && error.response) {
                return rejectWithValue(error.response.data);
            }
            return rejectWithValue("Creating category failed")
        }
    }
);

export const updateCategory = createAsyncThunk(
    "categories/update",
    async ({id, ...data}: {id:number} & Category, {rejectWithValue}) => {
        try {
            const response = await axios.put(`https://acesoftech.co.in/API/ecom4/category-api.php/categories/${id}`,
                data
            )
            return response.data;
        } catch (error) {
            if(axios.isAxiosError(error) &&  error.response) {
                return rejectWithValue(error.response.data)
            }
            return rejectWithValue("Update failed")
        }
    }
    )

export const deleteCategory = createAsyncThunk(
    "categories/delete",
    async (id:number, {rejectWithValue}) => {
        try {
            await axios.delete(`https://acesoftech.co.in/API/ecom4/category-api.php/categories/${id}`);
        return id;
        } catch (error) {
            if(axios.isAxiosError(error) && error.response) {
                return rejectWithValue(error.response.data);
            }
            return rejectWithValue("Delete operation failed")
        }
    }
)

interface CategoryState {
    items: any[];
    loading:boolean;
    error:string | null
}

const initialState: CategoryState = {
    items: [],
    loading:false,
    error:null
}

const categorySlice = createSlice({
    name:"categories",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder

        .addCase(fetchCategories.pending, (state) => {
            state.loading = true;
            state.error = null
        })

        .addCase(fetchCategories.fulfilled, (state,action) => {
            state.items = action.payload;
            state.loading = false;
        })
        .addCase(fetchCategories.rejected, (state,action) => {
            state.error = typeof action.payload === "string"
            ? action.payload : "failed to fetch categories";

            state.loading = false;
        })
        
        .addCase(createCategory.fulfilled, (state,action)=> {
            state.items.push(action.payload);
        })
        .addCase(updateCategory.fulfilled, (state,action)=> {
            const index = state.items.findIndex((cat)=> cat.id === action.payload.id);
            if (index !== -1) {
                state.items[index] = action.payload
            }
        })
        .addCase(deleteCategory.fulfilled,(state,action) => {
            state.items = state.items.filter((cat) => cat.id !== action.payload);
        });
    },
});

export default categorySlice.reducer