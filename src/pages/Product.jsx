import { Link } from "react-router-dom";

export const products = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Smartphone", price: 700 },
  { id: 3, name: "Tablet", price: 450 },
  { id: 4, name: "Headphones", price: 150 },
  { id: 5, name: "Smartwatch", price: 300 },
];

export function ProductPage() {
  return (
    <div>
      <h1>Products</h1>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <Link to={`/products/${product.id}`}>
              <p>{product.name}</p>
              <p>{product.price}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
