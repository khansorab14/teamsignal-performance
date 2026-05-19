"use client";

// import { useState } from "react";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/flatpickr.min.css";
import formStyles from "./form.module.scss";
// import styles from "./datepicker.module.scss";

interface DatePickerProps {
  value: string | Date;
  onChange: (date: Date) => void;
}

export default function DatePicker({ value, onChange }: DatePickerProps) {
  // const [date, setDate] = useState<Date | null>(null);

  return (
    <>
      <label className={formStyles.loginFormLabel}>Submission End Date</label>

      <div className={`${formStyles.dateWrapper} flex`}>
        <Flatpickr
          value={value}
          onChange={(selectedDates) => {
            if (selectedDates[0]) {
              onChange(selectedDates[0]);
            }
          }}
          placeholder="DD/MM/YYYY"
          options={{
            dateFormat: "d / m / Y",
            position: "auto right",
            disableMobile: true,
            prevArrow: `<span class="icon icon-arrow-left"></span>`,
            nextArrow: `<span class="icon icon-arrow-right-date"></span>`,
            minDate: "today", 

            locale: {
              firstDayOfWeek: 0,
              weekdays: {
                shorthand: ["S", "M", "T", "W", "T", "F", "S"],
                longhand: [
                  "Sunday",
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday"
                ]
              }
            }
          }}
          className={formStyles.datePicker}
        />
        <span className={`icon icon-calendar ${formStyles.iconCalendar}`} />
      </div>
    </>
  );
}