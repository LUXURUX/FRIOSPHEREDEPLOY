// src/hooks/useAuth.ts
import { auth } from "../lib/firebase";
import { useAppDispatch } from "../redux/hooks";
import { updateModal } from "../redux/features/authSlice";

const useAuth = () => {
  const dispatch = useAppDispatch();
  const requireAuth = (action: () => void) => {
    if (!auth.currentUser) {
      dispatch(updateModal(true));
      return;
    }
    action();
  };
  return { requireAuth };
};

export default useAuth;

