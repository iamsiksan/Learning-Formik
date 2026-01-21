import React from "react";
import { Field, ErrorMessage } from "formik";

function Select(props) {
  const { label, name, options, ...rest } = props;

  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-300">{label}</label>
      <Field
        as="select"
        id={name}
        name={name}
        {...rest}
        className="w-full px-3 py-1 border border-white rounded-xl
                        focus:outline-none
                        focus:border-0
                        focus:ring-2 focus:ring-green-500
                        focus:border-green-500 mt-1"
      >
        {options.map((option) => {
          return (
            <option
              key={option.value}
              value={option.value}
              className="bg-[#242424] text-white transition-all hover:bg-gray-500"
            >
              {option.key}
            </option>
          );
        })}
      </Field>
      <ErrorMessage name={name} component="div" className="text-red-600 mt-1" />
    </div>
  );
}

export default Select;
