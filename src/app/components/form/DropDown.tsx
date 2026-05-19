import { useState } from "react";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Collapse from "@mui/material/Collapse";

import formStyles from "./form.module.scss";
import styles from "./dropDown.module.scss";

interface DropDownProps {
  label: string;
  placeholder?: string;
  options: string[];
  value?: string;
  onChange?: (value: string) => void;
  [key: string]: any; // allows ...props
}

export default function DropDown({
  label,
  placeholder = "Select your answer",
  options,
  value,
  onChange,
  ...props
}: DropDownProps) {

  const [open, setOpen] = useState(false);

  const handleToggle = () => setOpen((prev) => !prev);

  const handleSelect = (selectedValue: string) => {
    setOpen(false);
    onChange?.(selectedValue);
  };

  return (
    <>
      <label className={formStyles.loginFormLabel}>{label}</label>

      <Box
        {...props}
        className={`${formStyles.loginFormField} ${styles.loginForm} ${props.className || ""}`}
      >
        <List>

          {/* Dropdown Button */}
          <ListItemButton onClick={handleToggle} className={formStyles.listBox}>
            <ListItemText
              primary={value || placeholder}
              primaryTypographyProps={{
                className: value
                  ? `${formStyles.listTextCustom} ${formStyles.selectedText} ${styles.listTextCustom}`
                  : formStyles.listTextCustom
              }}
            />
            <span className={`icon icon-arrow-down ${open ? "active-arrow" : ""}`} />
          </ListItemButton>

          {/* Dropdown Options */}
          <Collapse in={open} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {options.map((option, index) => (
                <ListItemButton
                  key={index}
                  sx={{ pl: 4 }}
                  onClick={() => handleSelect(option)}
                >
                  <ListItemText
                    primary={option}
                    primaryTypographyProps={{
                      className: `${formStyles.itemTextCustom} ${styles.itemTextCustom}`
                    }}
                  />
                </ListItemButton>
              ))}
            </List>
          </Collapse>

        </List>
      </Box>
    </>
  );
}