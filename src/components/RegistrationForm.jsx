import React from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import FormikControl from "./FormikControl";

function RegistrationForm() {
  const options = [
    { key: "Email", value: "emailmoc" },
    { key: "Telephone", value: "telephonemoc" },
  ];

  const initialValues = {
    email: "",
    password: "",
    confirmPassword: "",
    modeOfContact: "",
    phone: "",
  };

  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid Email format.").required("Required"),
    password: Yup.string().required("Required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), ""], "Passwords must match")
      .required("Required"),
    modeOfContact: Yup.string().required("Required"),
    phone: Yup.string().when("modeOfContact", {
      is: "telephonemoc",
      then: (schema) => schema.required("Required"),
      otherwise: (schema) => schema,
    }),
  });

  const onSubmit = (values) => {
    console.log("Form values: ", values);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border border-green-600 rounded-2xl shadow-md shadow-green-500">
      <h2 className="text-2xl font-semibold text-gray-200 mb-6">Register</h2>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {(formik) => (
          <Form className="flex flex-col space-y-4">
            {/* Email */}
            <FormikControl
              control="input"
              name="email"
              label="Email"
              type="email"
            />

            {/* Password */}
            <FormikControl
              control="input"
              name="password"
              label="Password"
              type="password"
            />

            {/* Confirm Password */}
            <FormikControl
              control="input"
              name="confirmPassword"
              label="Confirm Password"
              type="password"
            />

            {/* Mode of Contact */}
            <FormikControl
              control="radio"
              name="modeOfContact"
              label="Mode of Contact"
              options={options}
            />

            {/* Phone Number (conditionally required) */}
            <FormikControl
              control="input"
              name="phone"
              label="Phone Number"
              type="text"
            />

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!formik.isValid}
              className="bg-green-700 hover:bg-green-800 text-white font-medium rounded-lg px-4 py-2 mt-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Register
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default RegistrationForm;
