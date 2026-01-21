import { Field, ErrorMessage } from "formik";
import React from "react";

function Checkbox(props) {
  const { label, name, options, ...rest } = props;
  return (
    <div className="space-y-2">
      {/* Label for the checkbox group */}
      <label className="block text-sm font-medium text-gray-300">{label}</label>

      {/* Field render-prop */}
      <Field name={name} {...rest}>
        {({ field }) =>
          options.map(option => (
            <div
              key={option.key}
              className="flex items-center gap-2 cursor-pointer text-gray-200 hover:text-green-400 transition-colors"
            >
              <input
                type="checkbox"
                id={option.value}
                {...field}
                value={option.value}
                checked={field.value.includes(option.value)}
                className="w-4 h-4 accent-green-500 cursor-pointer"
              />
              <label htmlFor={option.value} className="text-sm select-none">
                {option.key}
              </label>
            </div>
          ))
        }
      </Field>

      {/* Error message */}
      <ErrorMessage
        name={name}
        component="div"
        className="text-xs text-red-500 mt-1"
      />
    </div>
  );
}

export default Checkbox;
