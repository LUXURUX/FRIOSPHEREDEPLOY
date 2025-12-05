import { FC, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../lib/firebase";
import { useAppDispatch } from "../redux/hooks";
import { doLogin, doLogout } from "../redux/features/authSlice";

// ⚠️ Versión segura: usa import dinámico para no fallar si subscribeCart no existe
const SessionListener: FC = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        dispatch(doLogin({ username: user.email ?? user.displayName ?? "" }));

        // Suscripción al carrito (opcional, solo si está exportada)
        import("../redux/features/cartSlice")
          .then((m) => {
            if (m.subscribeCart) {
              // @ts-ignore
              dispatch(m.subscribeCart());
            }
          })
          .catch((e) => console.error("subscribeCart import error:", e));
      } else {
        dispatch(doLogout());
      }
    });
    return () => unsub();
  }, [dispatch]);

  return null;
};

export default SessionListener;
