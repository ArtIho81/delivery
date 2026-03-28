import React, { type FC } from "react";

import styles from "./Button.module.css";

type ButtonProps = {
  type?: "button" | "submit";
  text: string;
  className: string;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

export const Button: FC<ButtonProps> = ({
  type = "button",
  className,
  text,
  disabled,
  onClick,
}) => {
  return (
    <button type={type} disabled={disabled} className={className} onClick={onClick}>
      {text}
    </button>
  );
};
