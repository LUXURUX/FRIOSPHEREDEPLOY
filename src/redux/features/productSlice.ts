import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "../../models/Product";
import { ProductSlice } from "../../models/ProductSlice";
import { Category } from "../../models/Category";

// 👇 Cambios por ID (pon los tuyos)
const OVERRIDES: Record<number, Partial<Product>> = {
  1: {
    title: "Enfriador horizontal FCH-200",
    price: 21000,
    thumbnail: "/EnfriadoresVer1.png", 
  },
  2: {
    title: "Enfriador horizontal FCH-500",
    price: 27000,
    thumbnail: "EnfriadoresVer2.png",
  },
  3: {
    title: "Enfriador Vertical FCV-160",
    price: 30000,
    thumbnail: "/EnfriadorHor1.png",
  },
  4: {
    title: "Enfriador Vertical FCV-802",
    price: 30000,
    thumbnail: "/EnfriadorHor2.png",
  },
  5: {
    title: "Refigerador grado medico",
    price: 18990,
    thumbnail: "/Refrimedico.png",
  },
  6: {
    title: "Congelador 1000L",
    price: 22000,
    thumbnail: "/congelador1.png",
  },
  7: {
    title: "Consevardor Grado Medico",
    price: 18990,
    thumbnail: "/Refrimedico.png" 
  },
  8: {
    title: "Vitrina refrigerada doble",
    price: 18990,
    thumbnail: "/congelador1.png",
  },
};

const initialState: ProductSlice = {
  allProducts: [],
  categories: [],
  newProducts: [],
  featuredProducts: [],
  wishlist: [],
};

export const productSlice = createSlice({
  name: "productSlice",
  initialState,
  reducers: {
    updateNewList: (state, action: PayloadAction<Product[]>) => {
      const patched = action.payload.map(p => ({ ...p, ...(OVERRIDES[p.id] || {}) }));
      return { ...state, newProducts: patched };
    },
    updateFeaturedList: (state, action: PayloadAction<Product[]>) => {
      const patched = action.payload.map(p => ({ ...p, ...(OVERRIDES[p.id] || {}) }));
      return { ...state, featuredProducts: patched };
    },
    addToWishlist: (state, action: PayloadAction<Product>) => {
      const { wishlist } = state;
      if (wishlist.findIndex(item => item.id === action.payload.id) === -1) {
        const updatedList = [...wishlist, action.payload];
        return { ...state, wishlist: updatedList };
      }
    },
    addCategories: (state, action: PayloadAction<Category[]>) => {
      return { ...state, categories: action.payload };
    },
    addProducts: (state, action: PayloadAction<Product[]>) => {
      const patched = action.payload.map(p => ({ ...p, ...(OVERRIDES[p.id] || {}) }));
      return { ...state, allProducts: patched };
    },
  },
});

export const {
  updateNewList,
  updateFeaturedList,
  addToWishlist,
  addCategories,
  addProducts,
} = productSlice.actions;
export default productSlice.reducer;

