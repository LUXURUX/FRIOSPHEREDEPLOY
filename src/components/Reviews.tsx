import { FC, useEffect, useState } from "react";
import RatingStar from "./RatingStar";
import { ReviewItem } from "../models/ReviewItem";

const reviews: ReviewItem[] = [
  {
    username: "atuny0",
    rating: 5,
    review:
      "Excelente refrigerador: enfría rápido, es silencioso y el espacio está muy bien distribuido. Muy contento con la compra.",
  },
  {
    username: "hbingley1",
    rating: 4,
    review:
      "Muy buen desempeño y relación calidad-precio. Mantiene la temperatura estable y los acabados se ven sólidos.",
  },
  {
    username: "rshawe2",
    rating: 3,
    review:
      "En general cumple: buen enfriamiento y consumo razonable. Podría tener más accesorios, pero funciona bien.",
  },
  {
    username: "yraigatt3",
    rating: 4,
    review:
      "Buen refrigerador para uso diario. Conserva muy bien los alimentos y el motor casi no se escucha.",
  },
  {
    username: "kmeus4",
    rating: 3,
    review:
      "Correcto para su precio: enfría parejo y el interior es práctico. Ideal para empezar sin gastar de más.",
  },
  {
    username: "dpettegre6",
    rating: 5,
    review:
      "De lo mejor: bajo consumo, luz LED y capacidad amplia. Perfecto para negocio, mantiene frías las bebidas todo el día.",
  },
  {
    username: "ggude7",
    rating: 4,
    review:
      "Buen rendimiento y acabados resistentes. Se limpia fácil y el control de temperatura responde rápido.",
  },
  {
    username: "nloiterton8",
    rating: 3,
    review:
      "Funciona bien y enfría lo necesario. Como punto a favor, ocupa poco espacio y el diseño es agradable.",
  },
  {
    username: "umcgourty9",
    rating: 4,
    review:
      "Estable y confiable: mantiene productos frescos sin variaciones. Recomendaría este modelo.",
  },
  {
    username: "rhallawellb",
    rating: 3,
    review:
      "Cumple con lo prometido: buena capacidad y temperatura constante. Opción segura para uso diario.",
  },
];


const getShuffledArr = () => {
  const arr: ReviewItem[] = [];
  const start = Math.floor(Math.random() * 4);
  for (let index = start; index < start + 5; index++) {
    arr.push(reviews[index]);
  }
  return arr;
};

const Reviews: FC<{ id: number }> = ({ id }) => {
  const [items, setItems] = useState<ReviewItem[]>([]);

  useEffect(() => {
    const _arr = getShuffledArr();
    setItems(_arr);
  }, [id]);

  return (
    <div className="px-2">
      <h1 className="text-2xl font-semibold mb-2">Reviews</h1>
      <div className="space-y-2">
        {items?.map(({ username, rating, review }) => (
          <div key={username} className="leading-4" data-test="review-item">
            <h3 className="font-semibold text-md">{username}</h3>
            <RatingStar rating={rating} />
            <p className="text-sm leading-4">{review}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Reviews;
