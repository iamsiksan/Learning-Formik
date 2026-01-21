import React from "react";
import { Field, Form, Formik, ErrorMessage } from "formik";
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
function ComponentForm() {
  //   const formik = useFormik({
  //     initialValues,
  //     onSubmit,
  //     validationSchema
  //   });

  return (
    <div className="flex justify-center items-center p-2 w-full h-screen">
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
        validateOnChange={false}
        validateOnBlur={false}
      >
        <Form>
          <div className="flex flex-col space-y-3 border-2 border-green-600 p-10 rounded-2xl shadow-md shadow-green-700">
            <label htmlFor="name">Name</label>
            <Field
              type="text"
              id="name"
              name="name"
              className='w-full px-3 py-1 border border-white rounded-xl
                        focus:outline-none
                        focus:border-0
                        focus:ring-2 focus:ring-green-500
                        focus:border-green-500"'
            />
            <ErrorMessage
              name="name"
              component="div"
              className="text-red-600 mt-1"
            />
            <label htmlFor="email">Email</label>
            <Field
              type="text"
              id="email"
              name="email"
              className='w-full px-3 py-1 border border-white rounded-xl
                        focus:outline-none
                        focus:border-0
                        focus:ring-2 focus:ring-green-500
                        focus:border-green-500"'
            />
            <ErrorMessage
              name="email"
              component="div"
              className="text-red-600 mt-1"
            />
            <label htmlFor="channel">Channel</label>
            <Field
              type="text"
              id="channel"
              name="channel"
              className='w-full px-3 py-1 border border-white rounded-xl
                        focus:outline-none
                        focus:border-0
                        focus:ring-2 focus:ring-green-500
                        focus:border-green-500"'
            />
            <ErrorMessage
              name="channel"
              component="div"
              className="text-red-600 mt-1"
            />
            <button
              type="submit"
              className="bg-green-700 rounded-lg px-2 py-1 mt-5"
            >
              Submit
            </button>
          </div>
        </Form>
      </Formik>
    </div>
  );
}

export default ComponentForm;
