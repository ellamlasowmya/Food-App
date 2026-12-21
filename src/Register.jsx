
import React from "react";
import { useForm } from "react-hook-form";

function Register() {
  const { register, handleSubmit, reset, watch } = useForm();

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

    alert("Registration successful!");

    reset();
  };

  return (
    <div className="register-container">
      <h2>Create Account</h2>

      <form onSubmit={handleSubmit(registerLogics)}>

        <input
          type="text"
          placeholder="Enter User Name"
          {...register("name", { required: true })}
        />
        <br /><br />

        <input
          type="password"
          placeholder="Enter Password"
          {...register("password", {
            required: true,
            minLength: 6
          })}
        />
        <br /><br />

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

        <input
          type="email"
          placeholder="Enter Email Address"
          {...register("email", { required: true })}
        />
        <br /><br />

        <input
          type="number"
          placeholder="Enter Phone Number"
          {...register("phone", { required: true })}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Enter Your Address"
          {...register("address", { required: true })}
        />
        <br /><br />

        <button type="submit">Register</button>

      </form>
    </div>
  );
}

export default Register;
