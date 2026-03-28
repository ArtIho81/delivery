import React, { type FC } from "react";

import styles from "./CartForm.module.css";
import { Input } from "../UI/Input/Input";
import { useAppDispatch } from "../../store/hooks";
import { changeCount } from "../../store/slices/cartSlice";

type CartItemProps = {
  id: number;
  img: string;
  title: string;
  price: number;
  count: number;
};

export const CartItem: FC<CartItemProps> = ({
  id,
  img,
  title,
  price,
  count,
}) => {
  const dispatch = useAppDispatch();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = +e.target.value;

    dispatch(
      changeCount({
        id,
        count: value,
      }),
    );
  };

  return (
    <div className={styles.cart_form_item}>
      <div className={styles.cart_form_item_img}>
        <img src={img} alt="" />
      </div>
      <div className={styles.cart_form_item_data}>
        <h2>{title}</h2>
        <p>Price: {price * count}</p>
        <div className={styles.cart_form_item_qty}>
          <Input
            type="number"
            min={0}
            value={count.toString()}
            onChange={handleChange}
          />
        </div>
      </div>
    </div>
  );
};
