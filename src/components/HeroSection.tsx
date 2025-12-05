import { FC } from "react";
import { Link } from "react-router-dom";

const HeroSection: FC = () => {
  return (
    <div className="bg-[#A6E0FF] dark:bg-slate-600 font-lora">
      <div className="container px-4 grid md:grid-cols-2 py-8 mx-auto">
        <div className="flex items-center">
          <div className="max-w-[450px] space-y-4">
            <p className="text-black dark:text-white">
              Empieza desde <span className="font-bold">$10,000</span>
            </p>
            <h2 className="text-black font-bold text-4xl md:text-5xl dark:text-white">
              Los mejores refigeradores
            </h2>
            <h3 className="text-2xl dark:text-white">
              Ofertas del <span className="text-red-600">-20%</span> todos los dias
            
            </h3>
            <Link
              to="/product/6"
              data-test="hero-btn"
              className="inline-block bg-white rounded-md px-6 py-3 hover:bg-blue-500 hover:text-white"
            >
              Comprar ahora
            </Link>
          </div>
        </div>
        <div>
          <img src="/bannersin.png" alt="hero" className="ml-auto" />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
