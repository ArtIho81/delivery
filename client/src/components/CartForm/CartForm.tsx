import React, { useEffect } from "react";
import { Input } from "../UI/Input/Input";
import { CartItem } from "./CartItem";
import { Button } from "../UI/Button/Button";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { getStoreCartItems, getUser } from "../../store/selectors";
import { Controller, useForm } from "react-hook-form";

import styles from "./CartForm.module.css";
import {
  addressInputRules,
  emailInputRules,
  nameInputRules,
  phoneInputRules,
} from "../../helpers/validationPatterns";
import { setUser, type User } from "../../store/slices/cartSlice";

export const CartForm = () => {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(getStoreCartItems);
  const user = useAppSelector(getUser);
  const totalPrice = cartItems.reduce(
    (acc, item) => (acc += item.price * item.count),
    0,
  );
  const {
    control,
    watch,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<User>({
    defaultValues: user,
    mode: "all",
  });

  const onSubmit = (user: User) => {
    const formData = { user, products: cartItems, totalPrice };
  };

  const btnDisabled = !isValid || totalPrice === 0;

  useEffect(() => {
    const subsciption = watch((value) => {
      dispatch(setUser(value));
    });

    return () => subsciption.unsubscribe();
  }, [watch]);

  return (
    <form className={styles.cart_form} onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.cart_form_user}>
        <div className={styles.cart_form_user_inputs}>
          <Controller
            name="name"
            control={control}
            rules={nameInputRules}
            render={({ field }) => (
              <Input {...field} label="Name:" error={errors.name?.message} />
            )}
          />
          <Controller
            name="email"
            control={control}
            rules={emailInputRules}
            render={({ field }) => (
              <Input
                {...field}
                type="email"
                label="Email:"
                error={errors.email?.message}
              />
            )}
          />
          <Controller
            name="phone"
            control={control}
            rules={phoneInputRules}
            render={({ field }) => (
              <Input
                {...field}
                type="phone"
                label="Phone:"
                error={errors.phone?.message}
              />
            )}
          />
          <Controller
            name="address"
            control={control}
            rules={addressInputRules}
            render={({ field }) => (
              <Input
                {...field}
                label="Address:"
                error={errors.address?.message}
              />
            )}
          />
        </div>
      </div>
      <div className={styles.cart_form_cart}>
        <div className={styles.cart_form_cart_items}>
          {cartItems.map((item) => (
            <CartItem
              id={item.id}
              title={item.title}
              img={item.img}
              price={item.price}
              count={item.count}
            />
          ))}
        </div>
        <div className={styles.cart_form_cart_price}>
          Total price: {totalPrice}
          <Button
            type="submit"
            text="Submit"
            disabled={btnDisabled}
            className={styles.cart_form_cart_submit}
          />
        </div>
      </div>
    </form>
  );
};
