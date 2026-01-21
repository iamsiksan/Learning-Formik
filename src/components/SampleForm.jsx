import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

const initialValues = {
  name: "",
  email: "",
  channel: "",
};

const onSubmit = (values) => {
  console.log("Form values: ", values);
};

// const validate = (values) => {
//   let errors = {};
//   if (!values.name) {
//     errors.name = "Required";
//   }
//   if (!values.email) {
//     errors.email = "Required";
//   } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
//     errors.email = "Invalid email format.";
//   }
//   if (!values.channel) {
//     errors.channel = "Required";
//   }
//   return errors
// };

const validationSchema = Yup.object({
  name: Yup.string().required("Required !"),
  email: Yup.string().email("Invalid email format.").required("Required!"),
  channel: Yup.string().required("Required!"),
});
function SampleForm() {
  const formik = useFormik({
    initialValues,
    onSubmit,
    validationSchema,
  });

  return (
    <div className="flex justify-center items-center p-2 w-full h-screen">
      <form action="" onSubmit={formik.handleSubmit}>
        <div className="flex flex-col space-y-3 border-2 border-green-600 p-10 rounded-2xl shadow-md shadow-green-700">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            {...formik.getFieldProps("name")}
            className='w-full px-3 py-1 border border-white rounded-xl
                        focus:outline-none
                        focus:border-0
                        focus:ring-2 focus:ring-green-500
                        focus:border-green-500"'
          />
          {formik.touched.name && formik.errors.name ? (
            <div className="text-red-600">{formik.errors.name}</div>
          ) : null}
          <label htmlFor="email">Email</label>
          <input
            type="text"
            id="email"
            name="email"
            {...formik.getFieldProps("name")}
            className='w-full px-3 py-1 border border-white rounded-xl
                        focus:outline-none
                        focus:border-0
                        focus:ring-2 focus:ring-green-500
                        focus:border-green-500"'
          />
          {formik.touched.email && formik.errors.email ? (
            <div className="text-red-600">{formik.errors.email}</div>
          ) : null}
          <label htmlFor="channel">Channel</label>
          <input
            type="text"
            id="channel"
            name="channel"
            {...formik.getFieldProps("channel")}
            className='w-full px-3 py-1 border border-white rounded-xl
                        focus:outline-none
                        focus:border-0
                        focus:ring-2 focus:ring-green-500
                        focus:border-green-500"'
          />
          {formik.touched.channel && formik.errors.channel ? (
            <div className="text-red-600">{formik.errors.channel}</div>
          ) : null}
          <button
            type="submit"
            className="bg-green-700 rounded-lg px-2 py-1 mt-5"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

export default SampleForm;
