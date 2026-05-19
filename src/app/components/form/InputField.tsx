"use client";

import TextField, { TextFieldProps } from "@mui/material/TextField";
import formStyles from "./form.module.scss";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import { useState } from "react";
import FilledInput, { FilledInputProps } from "@mui/material/FilledInput";

type InputFieldCustomProps = {
  label: string;
  id: string;
  passwordShowToggle?: boolean;
  showVerified?:boolean;
};

// Use Omit to prevent conflicts between your custom props and MUI props
type InputFieldProps = InputFieldCustomProps & Omit<TextFieldProps, "label">;

export default function InputField({
  id,
  label,
  passwordShowToggle,
  showVerified,
  ...props
}: InputFieldProps) {
  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  // 1. Destructure props that FilledInput doesn't accept
  // These usually come from TextFieldProps (like select, helperText, etc.)
  const { 
    helperText, 
    error, 
    fullWidth, 
    disabled,
    ...inputOnlyProps 
  } = props;

  return (
    <>
      <label htmlFor={id} className={formStyles.formLabel}>
        {label}
      </label>
      
      {passwordShowToggle ? (
        <FilledInput
          {...(inputOnlyProps as FilledInputProps)} // Cast to valid input props
          id={id}
          className={`${formStyles.formField} ${formStyles.formFieldPassword}`}
          type={showPassword ? "text" : "password"}
          endAdornment={
            <InputAdornment position="end">
              <IconButton
                aria-label={showPassword ? "hide password" : "show password"}
                onClick={handleClickShowPassword}
                onMouseDown={handleMouseDownPassword}
                onMouseUp={handleMouseUpPassword}
                edge="end"
              >
                {/* Pro tip: use @mui/icons-material icons here for better UI */}
                {showPassword ? <span className="icon icon-eye-off"></span> : <span className="icon icon-eye-on"></span>}
              </IconButton>
            </InputAdornment>
          }
        />
      ) : (
        disabled && showVerified ? (
          <div className={formStyles.disabledField}>
            <TextField
              id={id}
              variant="outlined"
              className={formStyles.formField}
              error={error}
              helperText={helperText}
              fullWidth={fullWidth}
              {...props}
            />
            <span className={`icon icon-check-circle ${formStyles.verifiedIcon}`}></span>
          </div>
        ) : (
          <TextField
            id={id}
            variant="outlined"
            className={formStyles.formField}
            error={error}
            helperText={helperText}
            fullWidth={fullWidth}
            {...props}
          />
        )
      )}
    </>
  );
}	