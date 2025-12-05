import { FC } from "react";
import { Product } from "../models/Product";
import RatingStar from "./RatingStar";
import { addToCartAsync } from "../redux/features/cartSlice";
import useAuth from "../hooks/useAuth";
import { useAppDispatch } from "../redux/hooks";
import toast from "react-hot-toast";
import { AiOutlineShoppingCart } from "react-icons/ai";
import PriceSection from "./PriceSection";

const ProductCard: FC<Product> = ({
  id,
  price,
  thumbnail,
  title,
  category,
  rating,
  discountPercentage,
}) => {
  const dispatch = useAppDispatch();
  const { requireAuth } = useAuth();

  const fbMsg = (err: any) => {
    const code = err?.code || err;
    const msg = err?.message || "";
    if (code === "AUTH_REQUIRED") return "Inicia sesión para agregar al carrito";
    if (code === "permission-denied" || msg.includes("insufficient permissions"))
      return "Permisos insuficientes en Firestore. Revisa las reglas.";
    return msg || String(code) || "Error desconocido";
  };

  const addCart = () => {
    const item = {
      id,
      title,
      price,
      discountPercentage: discountPercentage ?? 0,
      thumbnail,
      rating,
      category,
      quantity: 1,
    };
    requireAuth(() => {
      (dispatch as any)(addToCartAsync(item))
        .unwrap()
        .then(() => toast.success("Agregado al carrito"))
        .catch((e: any) => toast.error(fbMsg(e)));
    });
  };

  return (
    <div className="border border-gray-200 font-lato" data-test="product-card">
      {/* Antes había <Link> aquí. Lo quitamos para que no navegue. */}
      <div className="text-center border-b border-gray-200">
        <img
          src={thumbnail}
          alt={title}
          className="inline-block h-60 transition-transform duration-200 hover:scale-110 select-none"
          draggable={false}
        />
      </div>

      <div className="px-4 pt-4">
        <p className="text-gray-500 text-[14px] font-medium dark:text-white">
          {category}
        </p>
        {/* El título ya no es un Link */}
        <p
          className="font-semibold dark:text-white overflow-hidden text-ellipsis whitespace-nowrap block"
          title={title}
        >
          {title}
        </p>
      </div>

      <div className="px-4">
        <RatingStar rating={rating} />
      </div>

      <div className="flex flex-wrap items-center justify-between px-4 pb-4">
        {typeof discountPercentage === "number" && discountPercentage > 0 ? (
          <PriceSection discountPercentage={discountPercentage} price={price} />
        ) : (
          <p className="text-lg font-semibold dark:text-white">
            ${price.toFixed(2)}
          </p>
        )}

        <button
          type="button"
          className="flex items-center space-x-2 hover:bg-blue-500 text-white py-2 px-4 rounded bg-pink-500"
          onClick={addCart}
          data-test="add-cart-btn"
          title="Agregar"
        >
          <AiOutlineShoppingCart />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

