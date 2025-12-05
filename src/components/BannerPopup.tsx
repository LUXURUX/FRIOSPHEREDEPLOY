import { FC, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { updateBanner } from "../redux/features/homeSlice";

const BannerPopup: FC = () => {
  const show = useAppSelector((s) => s.homeReducer.isBannerVisible);
  const dispatch = useAppDispatch();

  useEffect(() => {
    // atajo para forzar mostrar en dev: ?showBanner=1
    const params = new URLSearchParams(window.location.search); // ojo: URLSearchParams (con h y P)
    if (params.get("showBanner") === "1") {
      dispatch(updateBanner(true));
      localStorage.removeItem("isBannerVisibleClosed");
      return;
    }

    const closed = localStorage.getItem("isBannerVisibleClosed") === "true";
    dispatch(updateBanner(!closed));
  }, [dispatch]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50">
      <div className="relative">
        <img
          src="/BannerDes.png"      
          alt="banner"
          className="w-[50vw] min-w-[300px] m-auto"
        />
        <button
          onClick={() => {
            dispatch(updateBanner(false));
            localStorage.setItem("isBannerVisibleClosed", "true");
          }}
          className="absolute top-0 right-0 m-2 bg-white rounded-full p-2"
          aria-label="Cerrar"
        >
          ✖
        </button>
      </div>
    </div>
  );
};

export default BannerPopup;

