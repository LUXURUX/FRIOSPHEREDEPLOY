// src/redux/features/authSlice.ts
import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { AuthSlice } from "../../models/AuthSlice";

type LoginPayload = { username: string };

const initialState: AuthSlice = {
  isLoggedIn: false,     // ⬅️ SIN localStorage por defecto
  modalOpen: false,
  username: "",
};

export const authSlice = createSlice({
  name: "authSlice",
  initialState,
  reducers: {
    updateModal: (state, action: PayloadAction<boolean>) => {
      state.modalOpen = action.payload;
    },
    doLogin: (state, action: PayloadAction<LoginPayload>) => {
      state.username = action.payload.username;
      state.isLoggedIn = true;
      state.modalOpen = false;
    },
    doLogout: (state) => {
      state.username = "";
      state.isLoggedIn = false;
    },
  },
});

export const { updateModal, doLogin, doLogout } = authSlice.actions;
export default authSlice.reducer;
