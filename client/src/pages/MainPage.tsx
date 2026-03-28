import { Aside } from "../components/Aside/Aside";
import { ProductCard } from "../components/ProductCard/ProductCard";
import { useAppSelector } from "../store/hooks";
import { getStoreProducts } from "../store/selectors";

export const MainPage = () => {
  const products = useAppSelector(getStoreProducts);

  return (
    <div className="main_page_wrapper">
      <Aside />
      <div className="product_list_wrapper">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
