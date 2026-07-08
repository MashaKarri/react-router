import { Route, Routes } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { HomePage } from "./pages/Home.jsx";
import { AboutPage } from "./pages/About.jsx";
import { ProductPage } from "./pages/Product.jsx";
import { ProductDetail } from "./pages/ProductDetail.jsx";
import { NotFound } from "./pages/NotFound.jsx";

function App() {
  return (
    <>
      <header>
        <NavLink to="/">home</NavLink>
        <NavLink to="/about">about</NavLink>
        <NavLink to="/products">products</NavLink>
      </header>

      <div>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products" element={<ProductPage />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
