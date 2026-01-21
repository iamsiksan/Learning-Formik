import React from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import FormikControl from "./FormikControl";

function FormikContainer() {
    const dropDownOptions=[
        {key:'Select an option' , value: ''},
        {key:'Option 1' , value: 'Option 1'},
        {key:'Option 2' , value: 'Option 2'},
        {key:'Option 3' , value: 'Option 3'}
    ]
    const radioOptions=[
        
        {key:'Option 1' , value: 'Option 1'},
        {key:'Option 2' , value: 'Option 2'},
        {key:'Option 3' , value: 'Option 3'}
    ]
    const checkboxOptions=[
        
        {key:'Option 1' , value: 'Option 1'},
        {key:'Option 2' , value: 'Option 2'},
        {key:'Option 3' , value: 'Option 3'}
    ]
  const initialValues = {
    email: "",
    description: "",
    selectOption: "",
    radioOption:"",
    checkboxOption: [],
    birthDate: null
  };
  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid email format.").required("Required"),
    description: Yup.string().required("Required"),
    selectOption: Yup.string().required("Required"),
    radioOption: Yup.string().required("Required"),
    checkboxOption: Yup.array().required("Required"),
    birthDate: Yup.date().required("Required").nullable()
  });
  const onSubmit = (values) => {
    console.log("Form values: ", values);
  };
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {(formik) => (
        <Form className="flex flex-col space-y-3 border-2 border-green-600 p-10 rounded-2xl shadow-md shadow-green-700">
          <FormikControl
            control="input"
            type="email"
            name="email"
            label="Email"
          />
          <FormikControl
            control="textarea"
            name="description"
            label="Description"
          />
           <FormikControl
                control="select"
                name="selectOption"
                label="Select an option"
                options={dropDownOptions}
             />
             <FormikControl
                control="radio"
                label="Select an option"
                name="radioOption"
                options={radioOptions}

              />
              <FormikControl
                control="checkbox"
                label="Select options"
                name="checkboxOption"
                options={checkboxOptions}
               />
               <FormikControl
                control="date"
                label="Select date"
                name="birthDate"
                />
          <button
            type="submit"
            className="bg-green-700 rounded-lg px-2 py-1 mt-5"
          >
           
            Submit
          </button>
        </Form>
      )}
    </Formik>
  );
}

export default FormikContainer;
