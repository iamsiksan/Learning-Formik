import React from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Field, ErrorMessage } from "formik";

function DatePickerField({ label, name, ...rest }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-300">{label}</label>

      <Field name={name}>
        {({ form, field }) => {
          const { setFieldValue } = form;
          const value = field.value;

          return (
            <DatePicker
              id={name}
              selected={value instanceof Date ? value : null}
              onChange={(date) => setFieldValue(name, date)}
               className="w-full px-3 py-1 border border-white rounded-xl
                        focus:outline-none
                        focus:border-0
                        focus:ring-2 focus:ring-green-500
                        focus:border-green-500 ml-1"
              dateFormat="dd/MM/yyyy"
              {...rest}
              
            />
          );
        }}
      </Field>

      <ErrorMessage
        name={name}
        component="div"
        className="text-red-600 mt-1"
      />
    </div>
  );
}

export default DatePickerField;
