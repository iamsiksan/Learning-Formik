import React from "react";
import { Field, ErrorMessage } from "formik";

function Input({ label, name, type = "text" }) {
  return (
    <div className="flex flex-col">
      <label htmlFor={name} className="text-gray-300 text-sm mb-1">
        {label}
      </label>

      <Field name={name}>
        {({ field, form }) => {
          const isError = form.touched[name] && form.errors[name];

          return (
            <>
              <input
                id={name}
                type={type}
                {...field}
                className={`w-full px-3 py-1 rounded-xl focus:outline-none focus:ring-2 border
                  ${isError
                    ? "border-red-500 focus:ring-red-500"
                    : "border-white focus:ring-green-500"} 
                  bg-[#242424] text-white`}
              />
              <ErrorMessage
                name={name}
                component="div"
                className="text-xs text-red-500 mt-1"
              />
            </>
          );
        }}
      </Field>
    </div>
  );
}

export default Input;
