import React from 'react'
import {Formik, Form} from 'formik'
import * as Yup from 'yup'
import FormikControl from './FormikControl'

function LoginForm() {
    const initialValues={
        email: "",
        password:""

    }

    const validationSchema = Yup.object({
        email: Yup.string().email("Invalid email format.").required("Required"),
        password: Yup.string().required("Required")

    })

    const onSubmit = values =>{
        console.log("Form values: ", values);
        
    }
  return (
    <Formik
    initialValues={initialValues}
    validationSchema={validationSchema}
    onSubmit={onSubmit}
    >
        {
            formik => {
                return <Form>
                    <FormikControl 
                    control="input"
                    name="email"
                    label="Email"
                    type="email"
                    />
                    <FormikControl 
                    control="input"
                    name="password"
                    label="Password"
                    type="password"
                    />
                    <button type='submit' className="bg-green-700 rounded-lg px-2 py-1 mt-5" disabled={!formik.isValid}>Login</button>

                </Form>
            }
        }
        
    </Formik>
  )
}

export default LoginForm