import { FC, useState } from "react";
import { RxCross1 } from "react-icons/rx";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { emptyCart, setCartState } from "../redux/features/cartSlice";
import CartRow from "./CartRow";
import toast from "react-hot-toast";
import useAuth from "../hooks/useAuth";

const Cart: FC = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.cartReducer.cartOpen);
  const items = useAppSelector((state) => state.cartReducer.cartItems);
  const [checkout, setCheckout] = useState(false);
  const { requireAuth } = useAuth();

  // Estado del formulario (solo apariencia)
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expMonth, setExpMonth] = useState("");
  const [expYear, setExpYear] = useState("");
  const [cvv, setCvv] = useState("");

  const calculateTotal = () => {
    let total = 0;
    for (const item of items) {
      const qty = item.quantity ?? 0;
      const discount = item.discountPercentage ?? 0;
      total += (item.price - (item.price * discount) / 100) * qty;
    }
    return total.toFixed(2);
  };

  // Formatea número de tarjeta 1234 5678 9012 3456
  const formatCard = (v: string) =>
    v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

  const handleOrder = () => {
    requireAuth(async () => {
      try {
        await (dispatch as any)(emptyCart()).unwrap?.();
        toast.success("Pago simulado y pedido confirmado", { duration: 3000 });
      } catch (e: any) {
        if (e === "AUTH_REQUIRED") {
          toast.error("Inicia sesión para completar el pedido");
          return;
        }
        toast.error(String(e));
      } finally {
        setCheckout(false);
        dispatch(setCartState(false));
      }
    });
  };

  // Enviar “pago” (solo valida básico y llama a handleOrder)
  const handlePaySubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const digits = cardNumber.replace(/\s/g, "");
    if (cardName.trim().length < 3) {
      toast.error("Nombre del titular inválido");
      return;
    }
    if (digits.length < 15 || digits.length > 16) {
      toast.error("Número de tarjeta inválido");
      return;
    }
    if (!expMonth || !expYear) {
      toast.error("Fecha de expiración incompleta");
      return;
    }
    if (!/^\d{3,4}$/.test(cvv)) {
      toast.error("CVV inválido");
      return;
    }

    handleOrder(); // simula cobro y vacía carrito
  };

  if (isOpen) {
    return (
      <div className="bg-[#0000007d] w-full min-h-screen fixed left-0 top-0 z-20 overflow-y-auto">
        {checkout ? (
          <div className="max-w-[400px] w-full min-h-full bg-white absolute right-0 top-0 p-6 font-karla dark:bg-slate-600 dark:text-white">
            <div className="flex items-center justify-between mb-2">
              <h1 className="font-bold text-xl">Tarjeta de crédito o débito</h1>
              <RxCross1
                className="text-[20px] cursor-pointer hover:opacity-70"
                onClick={() => setCheckout(false)}
              />
            </div>

            {/* Logos/Chips (simples para la pinta) */}
            <div className="flex items-center gap-2 text-xs mb-4">
              <span className="px-2 py-1 rounded bg-blue-600 text-white">VISA</span>
              <span className="px-2 py-1 rounded bg-yellow-500 text-white">Mastercard</span>
              <span className="px-2 py-1 rounded bg-sky-500 text-white">AmEx</span>
              <span className="px-2 py-1 rounded bg-gray-400 text-white">Débito</span>
            </div>

            <form onSubmit={handlePaySubmit} className="space-y-3">
              <div>
                <label className="block text-sm mb-1">Nombre del titular</label>
                <input
                  type="text"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  placeholder="Como aparece en la tarjeta"
                  className="w-full border border-gray-400 rounded px-3 py-2 dark:bg-slate-500"
                  autoComplete="cc-name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm mb-1">Número de tarjeta</label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCard(e.target.value))}
                  placeholder="1234 5678 9012 3456"
                  className="w-full border border-gray-400 rounded px-3 py-2 tracking-widest dark:bg-slate-500"
                  autoComplete="cc-number"
                  maxLength={19}
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-sm mb-1">Mes</label>
                  <select
                    value={expMonth}
                    onChange={(e) => setExpMonth(e.target.value)}
                    className="w-full border border-gray-400 rounded px-2 py-2 dark:bg-slate-500"
                    required
                  >
                    <option value="">Mes</option>
                    {Array.from({ length: 12 }, (_, i) => {
                      const m = String(i + 1).padStart(2, "0");
                      return (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      );
                    })}
                  </select>
                </div>
                <div>
                  <label className="block text-sm mb-1">Año</label>
                  <select
                    value={expYear}
                    onChange={(e) => setExpYear(e.target.value)}
                    className="w-full border border-gray-400 rounded px-2 py-2 dark:bg-slate-500"
                    required
                  >
                    <option value="">Año</option>
                    {Array.from({ length: 12 }, (_, i) => {
                      const y = new Date().getFullYear() + i;
                      return (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      );
                    })}
                  </select>
                </div>
                <div>
                  <label className="block text-sm mb-1">CVV</label>
                  <input
                    type="password"
                    inputMode="numeric"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                    placeholder="3 dígitos"
                    className="w-full border border-gray-400 rounded px-3 py-2 dark:bg-slate-500"
                    autoComplete="cc-csc"
                    maxLength={4}
                    required
                  />
                </div>
              </div>

              <div className="text-sm text-gray-500 dark:text-gray-200">
                <p>Total a pagar: <span className="font-bold">${calculateTotal()}</span></p>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  className="w-1/2 border border-gray-500 rounded cursor-pointer text-center py-2 hover:bg-gray-100 dark:hover:bg-slate-500"
                  onClick={() => setCheckout(false)}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="w-1/2 bg-blue-600 hover:bg-blue-700 text-white rounded py-2 font-semibold"
                  data-test="confirm-order-btn"
                >
                  Pagar ahora
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div
            className="max-w-[400px] w-full min-h-full bg-white absolute right-0 top-0 p-6 font-karla dark:bg-slate-600 dark:text-white"
            data-test="cart-container"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-2xl">Carrito</h3>
              <RxCross1
                className="text-[24px] cursor-pointer hover:opacity-70"
                onClick={() => dispatch(setCartState(false))}
                data-test="cart-close"
              />
            </div>

            <div className="mt-6 space-y-2">
              {items?.length > 0 ? (
                items.map((item) => <CartRow key={item.id} {...item} />)
              ) : (
                <div className="flex flex-col justify-center items-center p-4">
                  <img src="/emptyCart.jpg" alt="empty" className="w-40" />
                  <p className="text-center text-xl my-2">Tu carrito está vacío</p>
                </div>
              )}
            </div>

            {items?.length > 0 && (
              <>
                <div className="flex items-center justify-between p-2">
                  <h2 className="font-bold text-2xl">Total</h2>
                  <h2 className="font-bold text-2xl">${calculateTotal()}</h2>
                </div>
                <button
                  type="button"
                  data-test="checkout-btn"
                  onClick={() => setCheckout(true)}
                  className="w-full text-center text-white bg-blue-500 py-2 my-4 rounded font-bold text-xl hover:bg-blue-700"
                >
                  Pagar
                </button>
              </>
            )}
          </div>
        )}
      </div>
    );
  }

  return null;
};

export default Cart;

