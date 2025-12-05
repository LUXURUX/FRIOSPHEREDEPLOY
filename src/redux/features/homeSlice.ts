import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { HomeSlice } from "../../models/HomeSlice";

const initialState: HomeSlice = {
  isBannerVisible: true,   // default: visible; el componente decide si ocultar por localStorage
  isDarkMode: false,
  isLoading: false,
};

export const homeSlice = createSlice({
  name: "homeSlice",
  initialState,
  reducers: {
    updateBanner: (state, action: PayloadAction<boolean>) => {
      state.isBannerVisible = action.payload;
    },
    updateDarkMode: (state, action: PayloadAction<boolean>) => {
      state.isDarkMode = action.payload;
    },
    updateLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const { updateBanner, updateDarkMode, updateLoading } = homeSlice.actions;
export default homeSlice.reducer;
