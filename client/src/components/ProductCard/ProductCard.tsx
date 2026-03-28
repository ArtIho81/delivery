import React, { type FC } from "react";

import styles from "./ProductCard.module.css";
import { Button } from "../UI/Button/Button";
import { useAppDispatch } from "../../store/hooks";
import { addItem, type CartItem } from "../../store/slices/cartSlice";

type ProductCardProps = {
  product: Omit<CartItem, "count">;
};

export const ProductCard: FC<ProductCardProps> = ({ product }) => {
  const dispatch = useAppDispatch();

  const handleClick = () => {
    dispatch(addItem({ ...product, count: 1 }));
  };

  return (
    <div className={styles.product_card_wrapper}>
      <div className={styles.product_card_img}>
        <img src={product.img} />
      </div>
      <h2 className={styles.product_card_title}>{product.title}</h2>
      <Button
        className={styles.product_card_btn}
        text="add to Cart"
        onClick={handleClick}
      />
    </div>
  );
};
