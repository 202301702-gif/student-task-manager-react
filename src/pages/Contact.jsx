import React from "react";
import axios from "axios";

import useForm from "../hooks/useForm";

function Contact() {
  const initialValues = {
    fullName: "",
    email: "",
    password: "",
    phone: "",
    message: "",
  };

  const submitForm = async (formData) => {
    const response = await axios.post(
      "https://jsonplaceholder.typicode.com/posts",
      formData
    );

    return response.data;
  };

  const {
    values,
    errors,
    isSubmitting,
    submitError,
    successMessage,
    handleChange,
    handleSubmit,
  } = useForm(initialValues, submitForm);

  return (
    <div className="page-container">

      <div className="form-card">

        <h1>Contact Us</h1>

        <p className="form-description">
          Fill in the form below and send us your information.
        </p>

        {successMessage && (
          <div className="alert alert-success">
            {successMessage}
          </div>
        )}

        {submitError && (
          <div className="alert alert-danger">
            {submitError}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          noValidate
        >

          {/* Full Name */}

          <div className="mb-3">

            <label
              htmlFor="fullName"
              className="form-label"
            >
              Full Name
            </label>

            <input
              id="fullName"
              type="text"
              name="fullName"
              className={`form-control ${
                errors.fullName ? "is-invalid" : ""
              }`}
              value={values.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
            />

            {errors.fullName && (
              <div className="invalid-feedback">
                {errors.fullName}
              </div>
            )}

          </div>

          {/* Email */}

          <div className="mb-3">

            <label
              htmlFor="email"
              className="form-label"
            >
              Email Address
            </label>

            <input
              id="email"
              type="email"
              name="email"
              className={`form-control ${
                errors.email ? "is-invalid" : ""
              }`}
              value={values.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />

            {errors.email && (
              <div className="invalid-feedback">
                {errors.email}
              </div>
            )}

          </div>

          {/* Password */}

          <div className="mb-3">

            <label
              htmlFor="password"
              className="form-label"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              name="password"
              className={`form-control ${
                errors.password ? "is-invalid" : ""
              }`}
              value={values.password}
              onChange={handleChange}
              placeholder="Enter your password"
            />

            {errors.password && (
              <div className="invalid-feedback">
                {errors.password}
              </div>
            )}

          </div>

          {/* Phone */}

          <div className="mb-3">

            <label
              htmlFor="phone"
              className="form-label"
            >
              Phone Number
            </label>

            <input
              id="phone"
              type="tel"
              name="phone"
              className={`form-control ${
                errors.phone ? "is-invalid" : ""
              }`}
              value={values.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
            />

            {errors.phone && (
              <div className="invalid-feedback">
                {errors.phone}
              </div>
            )}

          </div>

          {/* Message */}

          <div className="mb-3">

            <label
              htmlFor="message"
              className="form-label"
            >
              Message
            </label>

            <textarea
              id="message"
              name="message"
              rows="4"
              className={`form-control ${
                errors.message ? "is-invalid" : ""
              }`}
              value={values.message}
              onChange={handleChange}
              placeholder="Write your message"
            />

            {errors.message && (
              <div className="invalid-feedback">
                {errors.message}
              </div>
            )}

          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Submitting..."
              : "Submit"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default Contact;