import { Field, ErrorMessage } from "formik";
import React from "react";

function Textarea(props) {
  const { label, name, ...rest } = props;
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-300">{label}</label>
      <Field
        as="textarea"
        id={name}
        name={name}
        {...rest}
        className="w-full px-3 py-1 border border-white rounded-xl
                        focus:outline-none
                        focus:border-0
                        focus:ring-2 focus:ring-green-500
                        focus:border-green-500"
      />
      <ErrorMessage name={name} component="div" className="text-red-600 mt-1" />
    </div>
  );
}

export default Textarea;
