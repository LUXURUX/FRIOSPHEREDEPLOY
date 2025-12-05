import { FC } from "react";
import { Link } from "react-router-dom";

const Banner: FC = () => (
  <div className="container mt-8 mx-auto px-4 md:flex font-lora">
    <img src="./public/BannerDes.png" alt="banner" className="md:w-1/2" />
    <div className="bg-[#e3edf6] dark:bg-slate-600 dark:text-white md:w-1/2 flex flex-col items-center text-center justify-center p-4">
      <h1 className="text-4xl font-bold mb-1">!Para tu pequeño empredimiento, no te pierdas nuestras ofertas!</h1>
      
      
    </div>
  </div>
);

export default Banner;
