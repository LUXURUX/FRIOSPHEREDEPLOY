// src/redux/features/cartSlice.ts
import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import { CartItem } from "../../models/CartItem";
import { CartSlice } from "../../models/CartSlice";
import { auth } from "../../lib/firebase";
import { db } from "../../lib/firebase";
import {
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
  collection,
  getDocs,
  writeBatch,
} from "firebase/firestore";

const initialState: CartSlice = {
  cartOpen: false,
  cartItems: [],
};

// Agregar/actualizar item en Firestore (rechaza si no hay sesión)
export const addToCartAsync = createAsyncThunk<
  CartItem,
  CartItem,
  { rejectValue: string }
>("cart/addToCartAsync", async (item, { rejectWithValue }) => {
  const uid = auth.currentUser?.uid;
  if (!uid) return rejectWithValue("AUTH_REQUIRED");
  await setDoc(doc(db, "carts", uid, "items", String(item.id)), item, { merge: true });
  return item;
});

// Eliminar un item del carrito en Firestore
export const removeFromCartAsync = createAsyncThunk<
  number | string,
  number | string,
  { rejectValue: string }
>("cart/removeFromCartAsync", async (id, { rejectWithValue }) => {
  const uid = auth.currentUser?.uid;
  if (!uid) return rejectWithValue("AUTH_REQUIRED");
  await deleteDoc(doc(db, "carts", uid, "items", String(id)));
  return id;
});

// Vaciar todo el carrito en Firestore
export const emptyCartAsync = createAsyncThunk<
  boolean,
  void,
  { rejectValue: string }
>("cart/emptyCartAsync", async (_: void, { rejectWithValue, dispatch }) => {
  const uid = auth.currentUser?.uid;
  if (!uid) return rejectWithValue("AUTH_REQUIRED");

  const colRef = collection(db, "carts", uid, "items");
  const snap = await getDocs(colRef);
  const batch = writeBatch(db);
  snap.forEach((d) => batch.delete(d.ref));
  await batch.commit();

  // Limpia Redux local también
  dispatch(cartSlice.actions.replaceAll([]));
  return true;
});

// Sincronización en tiempo real desde Firestore
export const subscribeCart = createAsyncThunk(
  "cart/subscribe",
  async (_: void, { dispatch, rejectWithValue }) => {
    const uid = auth.currentUser?.uid;
    if (!uid) return rejectWithValue("AUTH_REQUIRED");
    const colRef = collection(db, "carts", uid, "items");
    onSnapshot(colRef, (snap) => {
      const items: CartItem[] = [];
      snap.forEach((d) => items.push(d.data() as CartItem));
      dispatch(cartSlice.actions.replaceAll(items));
    });
  }
);

export const cartSlice = createSlice({
  name: "cartSlice",
  initialState,
  reducers: {
    setCartState: (state, action: PayloadAction<boolean>) => {
      state.cartOpen = action.payload;
    },
    replaceAll: (state, action: PayloadAction<CartItem[]>) => {
      state.cartItems = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(
        addToCartAsync.fulfilled,
        (state, action: PayloadAction<CartItem>) => {
          const exists = state.cartItems.find(
            (x) => String(x.id) === String(action.payload.id)
          );
          if (!exists) state.cartItems.push(action.payload);
          else {
            // si ya existe, actualiza cantidad/valores
            state.cartItems = state.cartItems.map((x) =>
              String(x.id) === String(action.payload.id) ? action.payload : x
            );
          }
        }
      )
      .addCase(
        removeFromCartAsync.fulfilled,
        (state, action: PayloadAction<number | string>) => {
          state.cartItems = state.cartItems.filter(
            (x) => String(x.id) !== String(action.payload)
          );
        }
      )
      .addCase(emptyCartAsync.fulfilled, (state) => {
        state.cartItems = [];
      });
  },
});

export const { setCartState, replaceAll } = cartSlice.actions;

// Aliases de compatibilidad para imports antiguos
export { addToCartAsync as addToCart };
export { removeFromCartAsync as removeFromCart };
export { emptyCartAsync as emptyCart };

export default cartSlice.reducer;


