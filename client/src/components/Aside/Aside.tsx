import { Button } from "../UI/Button/Button";
import { setActiveShop } from "../../store/slices/shopsSlice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { getActiveShop, getStoreShops } from "../../store/selectors";
import { getProducts } from "../../store/slices/productsSlice";

import styles from "./Aside.module.css";

export const Aside = () => {
  const dispatch = useAppDispatch();
  const shops = useAppSelector(getStoreShops);
  const activeShop = useAppSelector(getActiveShop);
  const aciveShopClass = styles.active_shop;

  const handleClick = (id: number) => {
    dispatch(setActiveShop(id));
    dispatch(getProducts(id));
  };

  return (
    <div className={styles.aside_wrapper}>
      <h2>Shops:</h2>
      {shops.map((shop) => (
        <Button
          className={`${styles.aside_btn} ${shop.id === activeShop ? aciveShopClass : ""}`}
          key={shop.id}
          text={shop.title}
          onClick={() => handleClick(shop.id)}
        />
      ))}
    </div>
  );
};
