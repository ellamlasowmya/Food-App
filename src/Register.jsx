import React from "react";
import { useForm } from "react-hook-form";

// Register Component
function Register() {

  // Initialize form methods
  const { register, handleSubmit, reset, watch } = useForm();

  // Function to handle user registration
  const registerLogics = (userdata) => {
    // Get existing users from local storage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check whether email already exists
    const existingUser = users.find(
      (user) => user.email === userdata.email
    );

    if (existingUser) {
      alert("Email already registered!");
      return;
    }

    // Remove confirmPassword before saving
    const { confirmPassword, ...newUser } = userdata;

    // Add new user
    users.push(newUser);

    // Save users in local storage
    localStorage.setItem("users", JSON.stringify(users));

    // Show success message
    alert("Registration successful!");

    // Clear the form
    reset();
  };

  return (
    // Main registration container
    <div className="register-container">
      <h2>Create Account</h2>

      {/* Registration form */}
      <form onSubmit={handleSubmit(registerLogics)}>

        {/* User name input */}
        <input
          type="text"
          placeholder="Enter User Name"
          {...register("name", { required: true })}
        />
        <br /><br />

        {/* Password input with minimum length validation */}
        <input
          type="password"
          placeholder="Enter Password"
          {...register("password", {
            required: true,
            minLength: 6
          })}
        />
        <br /><br />

        {/* Confirm password and check whether it matches */}
        <input
          type="password"
          placeholder="Confirm Password"
          {...register("confirmPassword", {
            required: true,
            validate: (value) =>
              value === watch("password") ||
              "Passwords do not match"
          })}
        />
        <br /><br />

        {/* Email input */}
        <input
          type="email"
          placeholder="Enter Email Address"
          {...register("email", { required: true })}
        />
        <br /><br />

        {/* Phone number input */}
        <input
          type="number"
          placeholder="Enter Phone Number"
          {...register("phone", { required: true })}
        />
        <br /><br />

        {/* Address input */}
        <input
          type="text"
          placeholder="Enter Your Address"
          {...register("address", { required: true })}
        />
        <br /><br />

        {/* Submit registration form */}
        <button type="submit">Register</button>

      </form>
    </div>
  );
}

// Export Register component
export default Register;