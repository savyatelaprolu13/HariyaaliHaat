import React from "react";
import { Link, useNavigate } from "react-router-dom";  // Import useNavigate
import { useForm } from "react-hook-form";
import { send } from "@emailjs/browser"; // Import Email.js
import "./RegisterPage.css";
import Navbar from "../Navbar/Navbar";
import StateDistrictSelector from "./StateDistrictSelector";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function SignUp() {
  const navigate = useNavigate();  // Hook for navigation

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      // Send a thank-you email using Email.js
      await send(
        "service_abon9rd", // Your Email.js Service ID
        "template_0s4bw1h", // Your Email.js Template ID
        {
          to_email: data.email,
          user_name: `${data.fname} ${data.lname}`,
          user_role: data.userRole,
        },
        "2sGU-pBm6DHztlTFc" // Your Email.js Public Key
      );

      const urls = {
        Farmer: "http://localhost:8070/farmer/register",
        Seller: "http://localhost:8070/seller/register",
        Deliveryman: "http://localhost:8070/deliveryman/register",
      };

      const response = await fetch(urls[data.userRole], {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast.success("Registration Successful!");
        // Redirect to login page after successful registration
        navigate("/login");
      } else {
        const errorData = await response.json();
        alert(errorData.error || "Registration failed");
      }
    } catch (error) {
      console.error("Failed to register:", error);
      alert("Registration failed");
    }
  };

  return (
    <div>
      <Navbar />
      <ToastContainer />
      <div className="signup-container">
        <form onSubmit={handleSubmit(onSubmit)} className="signup-form">
          <h3 className="signup-heading">Sign Up</h3>

          <div className="form-columns">
            <div className="form-column">
              {/* Role Selection */}
              <div className="form-group">
                <label htmlFor="userRole">Role</label>
                <select
                  id="userRole"
                  {...register("userRole", { required: "Role is required" })}
                  aria-label="Select your role"
                >
                  <option value="">Select Role</option>
                  <option value="Farmer">Farmer</option>
                  <option value="Seller">Consumer</option>
                </select>
                {errors.userRole && (
                  <span className="error">{errors.userRole.message}</span>
                )}
              </div>

              {/* First Name */}
              <div className="form-group">
                <label htmlFor="fname">First Name</label>
                <input
                  id="fname"
                  type="text"
                  placeholder="First Name"
                  {...register("fname", { required: "First name is required" })}
                  aria-label="First name"
                />
                {errors.fname && <span className="error">{errors.fname.message}</span>}
              </div>

              {/* Last Name */}
              <div className="form-group">
                <label htmlFor="lname">Last Name</label>
                <input
                  id="lname"
                  type="text"
                  placeholder="Last Name"
                  {...register("lname", { required: "Last name is required" })}
                  aria-label="Last name"
                />
                {errors.lname && <span className="error">{errors.lname.message}</span>}
              </div>

              {/* Email */}
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter Email"
                  {...register("email", { required: "Email is required" })}
                  aria-label="Email address"
                />
                {errors.email && <span className="error">{errors.email.message}</span>}
              </div>

              {/* Phone Number */}
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="Enter Phone Number"
                  {...register("phone", {
                    required: "Phone number is required",
                    pattern: {
                      value: /^[6-9]\d{9}$/,
                      message: "Invalid phone number format",
                    },
                  })}
                  aria-label="Phone number"
                />
                {errors.phone && <span className="error">{errors.phone.message}</span>}
              </div>
            </div>

            <div className="form-column">
              {/* State and District Selector */}
              <StateDistrictSelector register={register} errors={errors} />

              {/* Password */}
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  placeholder="Enter Password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 8,
                      message: "Password must be at least 8 characters long",
                    },
                    pattern: {
                      value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/
,
                      message:
                        "Password must contain uppercase, lowercase, a number, and a special character",
                    },
                  })}
                  aria-label="Password"
                />
                {errors.password && <span className="error">{errors.password.message}</span>}
              </div>

              {/* Confirm Password */}
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm Password"
                  {...register("confirmPassword", {
                    required: "Please confirm your password",
                    validate: (value) =>
                      value === watch("password") || "Passwords do not match",
                  })}
                  aria-label="Confirm password"
                />
                {errors.confirmPassword && (
                  <span className="error">{errors.confirmPassword.message}</span>
                )}
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="submit-button-container">
            <button type="submit" className="submit-button">
              Sign Up
            </button>
          </div>

          <p className="redirect-text">
            Already registered? <Link to="/login">Sign In</Link>
          </p>
        </form>
      </div>
    </div>
  );
}