
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


export type ProductPayload = {
  name: string;
  description: string;
  price: number;
  category_id: number;
  featured: number;
  image: string; 
};
export interface Product extends ProductPayload {
  id: number;
}
interface ProductState {
  products: Product[];
  product?: Product;
  loading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  products: [],
  product: undefined,
  loading: false,
  error: null,
};


const getAuthHeaders = () => {
  const token = localStorage.getItem("jwt");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};


export const fetchProducts = createAsyncThunk(
  "products/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        "https://acesoftech.co.in/API/ecom4/products-api.php/products"
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        return rejectWithValue(error.response.data);
      }
      return rejectWithValue("Failed to fetch all products");
    }
  }
);


export const fetchProductById = createAsyncThunk(
  "products/fetchById",
  async (id: number, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `https://acesoftech.co.in/API/ecom4/products-api.php/products/${id}`
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        return rejectWithValue(error.response.data);
      }
      return rejectWithValue("Failed to fetch product");
    }
  }
);


export const addProduct = createAsyncThunk(
  "products/add",
  async (data: FormData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        "https://acesoftech.co.in/API/ecom4/products-api.php/products",
        data,
        getAuthHeaders()
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        return rejectWithValue(error.response.data);
      }
      return rejectWithValue("Add product failed");
    }
  }
);


export const updateProduct = createAsyncThunk(
  "products/update",
  async ({ id, ...data }: { id: number } & ProductPayload, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `https://acesoftech.co.in/API/ecom4/products-api.php/products/${id}`,
        data,
        getAuthHeaders()
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        return rejectWithValue(error.response.data);
      }
      return rejectWithValue("Failed to update product");
    }
  }
);

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {

    builder.addCase(fetchProducts.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.loading = false;
      state.products = action.payload;
    });
    builder.addCase(fetchProducts.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });
    builder.addCase(fetchProductById.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchProductById.fulfilled, (state, action) => {
      state.loading = false;
      state.product = action.payload;
    });
    builder.addCase(fetchProductById.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });
    builder.addCase(addProduct.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(addProduct.fulfilled, (state, action) => {
      state.loading = false;
      state.products.push(action.payload);
    });
    builder.addCase(addProduct.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    builder.addCase(updateProduct.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(updateProduct.fulfilled, (state, action) => {
      state.loading = false;
      const index = state.products.findIndex((p) => p.id === action.payload.id);
      if (index !== -1) state.products[index] = action.payload;
      if (state.product?.id === action.payload.id) state.product = action.payload;
    });
    builder.addCase(updateProduct.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });
  },
});

export default productSlice.reducer;
