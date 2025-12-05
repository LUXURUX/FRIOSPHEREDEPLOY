import { FC } from "react";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { BsSearch } from "react-icons/bs";
import { useAppSelector, useAppDispatch } from "../redux/hooks";
import { setCartState, replaceAll } from "../redux/features/cartSlice";
import { updateModal, doLogout } from "../redux/features/authSlice";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { FaUser } from "react-icons/fa";
import CustomPopup from "./CustomPopup";
import { updateDarkMode } from "../redux/features/homeSlice";
import { MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";
import toast from "react-hot-toast";
import { logOut } from "../services/auth"; // ⬅️ cierra sesión en Firebase

const Navbar: FC = () => {
  const dispatch = useAppDispatch();
  const cartCount = useAppSelector((state) => state.cartReducer.cartItems.length);
  const username = useAppSelector((state) => state.authReducer.username);
  const isDarkMode = useAppSelector((state) => state.homeReducer.isDarkMode);
  const { requireAuth } = useAuth();

  const showCart = () => {
    requireAuth(() => dispatch(setCartState(true)));
  };

  const handleLogout = async () => {
    try {
      await logOut();              // ⬅️ signOut(auth) en Firebase
      dispatch(doLogout());        // limpia auth en Redux
      dispatch(replaceAll([]));    // limpia carrito local de inmediato
      toast.success("Sesión cerrada");
    } catch (e: any) {
      toast.error(e?.message || "No se pudo cerrar sesión");
    }
  };

  return (
    <div className="py-4 bg-white dark:bg-slate-800 top-0 sticky z-10 shadow-lg font-karla">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-4xl font-bold dark:text-white" data-test="main-logo">
            FrioSphere
          </Link>

          <div className="lg:flex hidden w-full max-w-[500px]">
        
            <input
              type="text"
              placeholder="Buscar algo..."
              className="border-2 border-blue-200 px-6 py-2 w-full dark:text-white dark:bg-slate-800"
            />
            <div className="bg-blue-400 text-white text-[26px] grid place-items-center px-4">
              <BsSearch />
            </div>
          </div>
<Link to="/tracker"
  className="ml-6 px-4 py-2 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition dark:bg-blue-600 dark:hover:bg-blue-500"
>
  Mapa
</Link>

           

         

            <div className="flex items-center gap-2">
              {username !== "" ? (
                <img src="/logosol.png" alt="avatar" className="w-6" />
              ) : (
                <FaUser className="text-gray-500 text-2xl dark:text-white" />
              )}

              <div className="text-gray-500 text-2xl flex items-center gap-3">
                {username !== "" ? (
                  <>
                    <CustomPopup />
                    {/* Botón de Logout real */}
                    <span
                      className="cursor-pointer text-sm px-2 py-1 rounded bg-gray-100 dark:bg-slate-700 dark:text-white hover:opacity-80"
                      onClick={handleLogout}
                    >
                      Salir
                    </span>
                  </>
                ) : (
                  <span
                    className="cursor-pointer hover:opacity-85 dark:text-white"
                    onClick={() => dispatch(updateModal(true))}
                    data-test="login-btn"
                  >
                    
                  </span>
                )}
              </div>
            </div>

            <div
              className="text-gray-500 text-[32px] relative hover:cursor-pointer hover:opacity-80"
              onClick={showCart}
              data-test="cart-btn"
            >
              <AiOutlineShoppingCart className="dark:text-white" />
              <div
                className="absolute top-[-15px] right-[-10px] bg-red-600 w-[25px] h-[25px] rounded-full text-white text-[14px] grid place-items-center"
                data-test="cart-item-count"
              >
                {cartCount}
              </div>
            </div>

            <div
              onClick={() => {
                dispatch(updateDarkMode(!isDarkMode));
                document.body.classList.toggle("dark");
              }}
            >
              {isDarkMode ? (
                <MdOutlineLightMode className="cursor-pointer" size={30} />
              ) : (
                <MdOutlineDarkMode className="cursor-pointer" size={30} />
              )}
            </div>
          
        </div>
      </div>
    </div>
  );
};

export default Navbar;

