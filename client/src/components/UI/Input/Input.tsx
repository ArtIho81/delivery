import React, { type FC } from "react";

import styles from "./Input.module.css";

type InputProps = {
  className?: string;
  type?: string;
  label?: string;
  value?: string;
  min?: number;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export const Input: FC<InputProps> = ({
  className = styles.form_input,
  type = "text",
  label,
  value,
  min,
  error,
  onChange,
}) => {
  const inputClassName = error ? styles.error : "";

  return (
    <div className={className}>
      {label && <label htmlFor={label}>{label}</label>}
      <input
        className={inputClassName}
        type={type}
        name={label?.toLowerCase()}
        value={value ?? ""}
        min={min}
        onChange={onChange}
      />
      <p className={styles.form_input_error}>{error}</p>
    </div>
  );
};
