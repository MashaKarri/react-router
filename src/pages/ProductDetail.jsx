import { useParams } from "react-router-dom";
import { products } from "./Product.jsx";

export function ProductDetail() {
  const { id } = useParams();

  const prod = products.find((i) => i.id === Number(id));

  return (
    <div>
      <h1>{prod.name}</h1>
      <h2>{prod.price}</h2>
    </div>
  );
}
