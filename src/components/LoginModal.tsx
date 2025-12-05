import { FC, FormEvent, useState, useEffect } from "react";
import { useAppSelector, useAppDispatch } from "../redux/hooks";
import { RxCross1 } from "react-icons/rx";
import { RiUser3Fill, RiLockPasswordFill } from "react-icons/ri";
import { GiArchiveRegister } from "react-icons/gi";
import { FaUnlock } from "react-icons/fa";
import { signIn, signUp } from "../services/auth";
import toast from "react-hot-toast";
import { doLogin, updateModal } from "../redux/features/authSlice";

const LoginModal: FC = () => {
  const dispatch = useAppDispatch();
  const open = useAppSelector((state) => state.authReducer.modalOpen);

  // false = login, true = register
  const [isRegister, setIsRegister] = useState(false);

  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");

  // -------------------------------------------------------
  // 🔐 VALIDACION DE CONTRASEÑA SEGURA
  // -------------------------------------------------------
  const validatePassword = (password: string): string | null => {
    if (password.length < 8)
      return "La contraseña debe tener mínimo 8 caracteres";

    if (!/[A-Z]/.test(password))
      return "Agrega al menos una letra mayúscula";

    if (!/[a-z]/.test(password))
      return "Agrega al menos una letra minúscula";

    if (!/[0-9]/.test(password))
      return "Agrega al menos un número";

    if (/^\d+$/.test(password))
      return "La contraseña no puede ser solo números";

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password))
      return "Agrega al menos un carácter especial";

    return null; // ✔ contraseña válida
  };

  // -------------------------------------------------------
  // 🔄 LIMPIAR FORMULARIO AL CERRAR MODAL
  // -------------------------------------------------------
  useEffect(() => {
    if (!open) {
      setEmail("");
      setPassword("");
      setDisplayName("");
      setIsRegister(false);
    }
  }, [open]);

  // limpiar al cambiar entre login/register
  useEffect(() => {
    setEmail("");
    setPassword("");
    setDisplayName("");
  }, [isRegister]);

  // -------------------------------------------------------
  // 🔥 MANEJO DEL FORMULARIO
  // -------------------------------------------------------
  const submitForm = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      if (isRegister) {
        const error = validatePassword(password);
        if (error) {
          toast.error(error);
          return;
        }

        await signUp(email, password, displayName || undefined);
        toast.success("Cuenta creada");
      } else {
        await signIn(email, password);
        toast.success("Sesión iniciada");
      }

      dispatch(doLogin({ username: email }));
      dispatch(updateModal(false));
    } catch (err: any) {
      toast.error(err.message || "Error");
    }
  };

  if (!open) return null;

  return (
    <div className="bg-[#0000007d] fixed inset-0 z-30 flex items-center justify-center">
      <div className="w-[94%] max-w-md rounded-xl bg-white p-6 font-karla dark:bg-slate-700 dark:text-white relative">
        <button
          className="absolute right-3 top-3 text-xl hover:opacity-70"
          onClick={() => dispatch(updateModal(false))}
          aria-label="Cerrar"
        >
          <RxCross1 />
        </button>

        <div className="flex items-center space-x-2 mb-4">
          {isRegister ? <GiArchiveRegister /> : <FaUnlock />}
          <h2 className="text-2xl font-bold">
            {isRegister ? "Crear cuenta" : "Iniciar sesión"}
          </h2>
        </div>

        <form onSubmit={submitForm} className="flex flex-col space-y-3">

          {/* Nombre visible solo en registro */}
          {isRegister && (
            <div className="relative">
              <input
                data-test="input-displayName"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Nombre para mostrar (opcional)"
                className="border w-full border-black py-2 px-8 rounded dark:bg-slate-600"
              />
              <RiUser3Fill className="absolute top-3 left-2 text-lg" />
            </div>
          )}

          {/* Email */}
          <div className="relative">
            <input
              data-test="input-username"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Correo electrónico"
              className="border w-full border-black py-2 px-8 rounded dark:bg-slate-600"
              required
            />
            <RiUser3Fill className="absolute top-3 left-2 text-lg" />
          </div>

          {/* Password */}
          <div className="relative">
            <input
              data-test="input-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Contraseña"
              className="border w-full border-black py-2 px-8 rounded dark:bg-slate-600"
              required
            />
            <RiLockPasswordFill className="absolute top-3 left-2 text-lg" />
          </div>

          {/* Botón */}
          <input
            data-test="input-submit"
            type="submit"
            value={isRegister ? "Registrarme" : "Iniciar sesión"}
            className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded py-2"
          />
        </form>

        <p className="mt-4 text-center text-sm">
          {isRegister ? "¿Ya tienes cuenta?" : "¿No tienes cuenta?"}{" "}
          <span
            className="text-blue-600 hover:underline cursor-pointer"
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? "Ir a iniciar sesión" : "Crear una cuenta"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginModal;
