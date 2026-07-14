import { Route, Routes } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { HomePage } from "./pages/Home.jsx";
import { AboutPage } from "./pages/About.jsx";
import { ProductPage } from "./pages/Product.jsx";
import { ProductDetail } from "./pages/ProductDetail.jsx";
import { NotFound } from "./pages/NotFound.jsx";

const StyledLink = styled(Link)`
  color: red;

  &:hover {
    color: green;
  }
`;

function App() {
  return (
    <>
      <header>
        <StyledLink to="/">home</StyledLink>
        <StyledLink to="/about">about</StyledLink>
        <StyledLink to="/products">products</StyledLink>
      </header>

      <div>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about/ofe" element={<OfertaPage />} />
          <Route path="/products" element={<ProductPage />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
