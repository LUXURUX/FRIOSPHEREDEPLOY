import { FC } from "react";
import { CartItem } from "../models/CartItem";
import { IoIosAddCircleOutline, IoIosRemoveCircleOutline } from "react-icons/io";
import { useAppDispatch } from "../redux/hooks";
import { RiDeleteBin6Line } from "react-icons/ri";
import useDiscount from "../hooks/useDiscount";
import { addToCartAsync, removeFromCartAsync } from "../redux/features/cartSlice";
import useAuth from "../hooks/useAuth";
import toast from "react-hot-toast";

const CartRow: FC<CartItem> = ({
  id,
  thumbnail,
  title,
  price,
  quantity = 1,
  rating,
  category,
  discountPercentage = 0,
}) => {
  const dispatch = useAppDispatch();
  const { requireAuth } = useAuth();
  const result = useDiscount({ price, discount: discountPercentage });

  // Traduce errores a mensajes legibles
  const fbMsg = (err: any) => {
    const code = err?.code || err;
    const msg = err?.message || "";
    if (code === "AUTH_REQUIRED") return "Inicia sesión para modificar el carrito";
    if (code === "permission-denied" || msg.includes("insufficient permissions"))
      return "Permisos insuficientes en Firestore. Revisa las reglas.";
    return msg || String(code) || "Error desconocido";
  };

  const inc = () => {
    const item: CartItem = {
      id,
      title,
      price,
      discountPercentage,
      thumbnail,
      rating,
      category,
      quantity: (quantity || 0) + 1,
    };
    requireAuth(() => {
      (dispatch as any)(addToCartAsync(item))
        .unwrap()
        .catch((e: any) => toast.error(fbMsg(e)));
    });
  };

  const dec = () => {
    if ((quantity || 1) <= 1) {
      del();
      return;
    }
    const item: CartItem = {
      id,
      title,
      price,
      discountPercentage,
      thumbnail,
      rating,
      category,
      quantity: (quantity || 1) - 1,
    };
    requireAuth(() => {
      (dispatch as any)(addToCartAsync(item))
        .unwrap()
        .catch((e: any) => toast.error(fbMsg(e)));
    });
  };

  const del = () => {
    requireAuth(() => {
      (dispatch as any)(removeFromCartAsync(id))
        .unwrap()
        .catch((e: any) => toast.error(fbMsg(e)));
    });
  };

  return (
    <div className="grid grid-cols-7 gap-3 border items-center">
      <img src={thumbnail} alt="thumbnail" className="h-20 col-span-2" />
      <div className="col-span-3">
        <h3 className="font-bold leading-4">{title}</h3>
        <div className="flex space-x-2 items-center">
          <h3 className="font-semibold">${result.toFixed(2)}</h3>
          {discountPercentage !== 0 && (
            <span className="text-xs">-{discountPercentage}%</span>
          )}
        </div>

        <div className="flex items-center space-x-1">
          <IoIosRemoveCircleOutline
            className="cursor-pointer hover:opacity-80"
            onClick={dec}
            data-test="cart-reduce-btn"
            title="Disminuir"
          />
          <span data-test="cart-item-quantity">{quantity}</span>
          <IoIosAddCircleOutline
            className="cursor-pointer hover:opacity-80"
            data-test="cart-increase-btn"
            onClick={inc}
            title="Aumentar"
          />
        </div>
      </div>
      <div className="font-bold col-span-2">
        {quantity && (
          <span data-test="cart-item-price">
            ${(result * quantity).toFixed(2)}
          </span>
        )}
        <RiDeleteBin6Line
          className="text-red-500 cursor-pointer text-2xl hover:text-red-600"
          onClick={del}
          data-test="cart-remove-btn"
          title="Eliminar"
        />
      </div>
    </div>
  );
};

export default CartRow;

