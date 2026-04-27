import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import React, { useState } from "react";
import "./FormikYup.css";

const FormikYup = () => {
  const [showModal, setShowModal] = useState(false);
  const countries = [
    { label: "Please select a country", value: "" },
    { label: "Egypt", value: "egypt" },
    { label: "KSA", value: "ksa" },
    { label: "USA", value: "usa" },
    { label: "Zagazig", value: "zag" },
  ];
  const initialValues = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    gender: "",
    terms: false,
    country: "",
  };
  const validationSchema = Yup.object({
    firstName: Yup.string()
      .max(15, "First name must be 15 characters or less")
      .required("First name is required"),
    lastName: Yup.string()
      .required("Last name is required")
      .max(15, "Last name must be 15 characters or less"),
    email: Yup.string()
      .email("Please enter a valid email address")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .required("Please confirm your password")
      .oneOf([Yup.ref("password")], "Passwords must match"),
    gender: Yup.string()
      .required("Gender is required")
      .oneOf(["male", "female"], "Please select a gender"),
    terms: Yup.boolean().oneOf([true], "You must accept the terms"),
    country: Yup.string().required("Country is required"),
  });

  const handleSubmit = (values, actions) => {
    setShowModal(true);
    actions.setSubmitting(false);
    console.log(values);
    console.log(actions);
    actions.resetForm();
  };
  return (
    <div className="form-task-wrap">
      <h2 className="form-task-title">Sign up form</h2>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className="form-task-form">
            <div className="form-task-group">
              <label htmlFor="firstName">First name</label>

              <Field name="firstName" />
              <div className="form-task-error">
                <ErrorMessage name="firstName" />
              </div>
            </div>

            <div className="form-task-group">
              <label htmlFor="lastName">Last name</label>

              <Field name="lastName" />
              <div className="form-task-error">
                <ErrorMessage name="lastName" />
              </div>
            </div>

            <div className="form-task-group">
              <label htmlFor="email">Email</label>

              <Field name="email" />
              <div className="form-task-error">
                <ErrorMessage name="email" />
              </div>
            </div>

            <div className="form-task-group">
              <label htmlFor="password">Password</label>

              <Field name="password" />
              <div className="form-task-error">
                <ErrorMessage name="password" />
              </div>
            </div>

            <div className="form-task-group">
              <label htmlFor="confirmPassword">Confirm password</label>

              <Field name="confirmPassword" />
              <div className="form-task-error">
                <ErrorMessage name="confirmPassword" />
              </div>
            </div>

            <div className="form-task-group">
              <label htmlFor="gender">Gender</label>
              <div className="form-task-inline">
                <label htmlFor="male">male</label>
                <Field name="gender" type="radio" value="male" />

                <label htmlFor="female">female</label>
                <Field name="gender" type="radio" value="female" />
              </div>
              <div className="form-task-error">
                <ErrorMessage name="gender" />
              </div>
            </div>
            <div className="form-task-group">
              <label htmlFor="country">Country</label>

              <Field name="country" as="select">
                {countries.map((country) => (
                  <option key={country.value} value={country.value}>
                    {country.label}
                  </option>
                ))}
              </Field>
              <div className="form-task-error">
                <ErrorMessage name="country" />
              </div>
            </div>

            <div className="form-task-group">
              <label htmlFor="terms">Accept terms</label>
              <Field name="terms" type="checkbox" />
              <div className="form-task-error">
                <ErrorMessage name="terms" />
              </div>
            </div>

            <div className="form-task-actions">
              <button type="submit" disabled={isSubmitting === true}>
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>
            </div>
          </Form>
        )}
      </Formik>
      {showModal && (
        <div className="form-task-success">Form sent successfully</div>
      )}
    </div>
  );
};

export default FormikYup;
