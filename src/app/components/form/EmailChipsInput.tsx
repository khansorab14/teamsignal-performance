"use client";

import { useState, ClipboardEvent } from "react";
import { Autocomplete, TextField, Chip, TextFieldProps } from "@mui/material";
import Image from "next/image";

type EmailChipsInputProps = {
  label: string;
  value: string[];
  onChange: (emails: string[]) => void;
  id?: string;
  minRows?: number;
  helperText?: string;
  error?: boolean;
  deleteIconSrc?: string;
} & Omit<TextFieldProps, "value" | "onChange" | "label">;// ... Types remain the same ...

export default function EmailChipsInput({
  label,
  value,
  onChange,
  id,
  helperText,
  error,
  minRows = 3,
  deleteIconSrc,
  ...textFieldProps
}: EmailChipsInputProps) {
  const [inputValue, setInputValue] = useState("");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleChange = (event: any, newValue: string[]) => {
    // Standard change handler for typing/selecting/deleting
    const validEmails = newValue.filter((email) => emailRegex.test(email));
    onChange(validEmails);
  };

  const handlePaste = (event: ClipboardEvent<HTMLDivElement>) => {
    // 1. Stop native paste
    event.preventDefault();
    
    // 2. Get data from clipboard
    const pastedData = event.clipboardData.getData("text");
    
    // 3. Split by common delimiters (newline, space, comma, semicolon)
    const splitEmails = pastedData.split(/[\s,;]+/);
    
    // 4. Validate and trim
    const validPastedEmails = splitEmails
      .map((email) => email.trim())
      .filter((email) => email !== "" && emailRegex.test(email));

    if (validPastedEmails.length > 0) {
      // 5. Merge with existing values (and prevent duplicates)
      const currentValues = Array.isArray(value) ? value : [];
      const mergedEmails = Array.from(new Set([...currentValues, ...validPastedEmails]));
      
      // 6. Trigger the parent's onChange
      onChange(mergedEmails);
      
      // 7. CRITICAL: Clear the input text so the next paste/type is fresh
      setInputValue(""); 
    }
  };

  return (
    <div>
      <label
        htmlFor={id}
        style={{ marginBottom: 4, display: "block", fontWeight: 600 }}
      >
        {label}
      </label>

      <Autocomplete
        multiple
        freeSolo
        options={[]}
        value={value}
        inputValue={inputValue}
        // This keeps the local typing state in sync
        onInputChange={(event, newInputValue, reason) => {
          if (reason === 'input') {
            setInputValue(newInputValue);
          } else if (reason === 'reset' || reason === 'clear') {
            setInputValue("");
          }
        }}
        onChange={handleChange}
        onKeyDown={(event) => {
          // Allow manual Enter key for single emails
          if (event.key === 'Enter' && inputValue) {
            event.preventDefault();
            if (emailRegex.test(inputValue)) {
              if (!value.includes(inputValue)) {
                onChange([...value, inputValue]);
              }
              setInputValue("");
            }
          }
        }}
        renderTags={(tagValue: string[], getTagProps) =>
          tagValue.map((option: string, index: number) => (
            <Chip
              label={option}
              {...getTagProps({ index })}
              key={`${option}-${index}`} // Better keying
              sx={{
                backgroundColor: "#fde8c3",
                borderRadius: "20px",
                fontWeight: 500,
                margin: "2px"
              }}
              deleteIcon={
                deleteIconSrc ? (
                  <span style={{width: '16px', height: '16px', display: 'inline-flex'}}>
                    <Image
                      width={16}
                      height={16}
                      src={deleteIconSrc}
                      alt="remove"
                    />
                  </span>
                ) : undefined
              }
            />
          ))
        }
        renderInput={(params) => (
          <TextField
            {...params}
            id={id}
            placeholder={value.length === 0 ? "Enter Team Email ID’s" : ""}
            helperText={helperText}
            error={error}
            multiline
            minRows={minRows}
            onPaste={handlePaste}
            {...textFieldProps}
          />
        )}
      />
    </div>
  );
}