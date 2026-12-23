import axios from "axios";
import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const initialData = {
    fullName: "", dob: "", gender: "", email: "", mobile: "",
    username: "", password: "", confirmPassword: "",
    addressLine1: "", addressLine2: "", country: "", state: "",
    city: "", locality: "", pinCode: "", alternateMobile: "",
    securityQuestion: "", securityAnswer: "", preferredLanguage: "English",
    isTermsAccepted: false
  };

  const [formData, setFormData] = useState(initialData);
  const [profileImage, setProfileImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Password and Confirm Password do not match");
      return;
    }

    if (!formData.isTermsAccepted) {
      setError("Please accept Terms and Conditions");
      return;
    }

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        if (key !== "confirmPassword")
          data.append(key, formData[key]);
      });

      if (profileImage) {
        data.append("profileImage", profileImage);
      }

      for (let [key, value] of data.entries())
        console.log(key, value);

      console.log("data is", data)

      const response = await axios.post("http://localhost:1300/user/register", data);

      if (response) {
        console.log("response data is", response.data)
      }

      if (response.data.success) {
        // toast.success("Registration successful! Please login.");
        navigate("/login");
      }
      else {
        toast.error("Registration failed");
      }

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <Toaster />
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="card shadow">
              <div className="card-header bg-dark text-white text-center py-2">
                <h3 className="mb-0">Create Your Account</h3>
              </div>

              <div className="card-body p-4">
                {message && <div className="alert alert-success">{message}</div>}
                {error && <div className="alert alert-danger">{error}</div>}

                <form onSubmit={handleSubmit}>
                  <h5 className="text-dark mb-3">1. Personal Information</h5>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Full Name *</label>
                      <input type="text" name="fullName" className="form-control" value={formData.fullName} onChange={handleChange} required />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Date of Birth</label>
                      <input type="date" name="dob" className="form-control" value={formData.dob} onChange={handleChange} />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Gender</label>
                      <select name="gender" className="form-select" value={formData.gender} onChange={handleChange}>
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Email Address *</label>
                      <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Mobile Number *</label>
                      <input type="tel" name="mobile" className="form-control" value={formData.mobile} onChange={handleChange} minLength="10" maxLength="10" pattern="[0-9]{10}" required />
                    </div>

                  </div>

                  <hr />
                  <h5 className="text-dark mb-3">2. Login Credentials</h5>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Username *</label>
                      <input type="text" name="username" className="form-control" value={formData.username} onChange={handleChange} required />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Password *</label>
                      <input type="password" name="password" className="form-control" value={formData.password} onChange={handleChange} required />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Confirm Password *</label>
                      <input type="password" name="confirmPassword" className="form-control" value={formData.confirmPassword} onChange={handleChange} required />
                    </div>

                  </div>

                  <hr />
                  <h5 className="text-dark mb-3">3. Address Information</h5>

                  <div className="row g-3">

                    <div className="col-md-6">
                      <label className="form-label">Address Line 1 *</label>
                      <input type="text" name="addressLine1" className="form-control" value={formData.addressLine1} onChange={handleChange} required />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Address Line 2</label>
                      <input type="text" name="addressLine2" className="form-control" value={formData.addressLine2} onChange={handleChange} />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Country *</label>
                      <input type="text" name="country" className="form-control" value={formData.country} onChange={handleChange} required />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">State *</label>
                      <input type="text" name="state" className="form-control" value={formData.state} onChange={handleChange} required />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">City *</label>
                      <input type="text" name="city" className="form-control" value={formData.city} onChange={handleChange} required />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Area / Locality</label>
                      <input type="text" name="locality" className="form-control" value={formData.locality} onChange={handleChange} />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">PIN Code *</label>
                      <input type="text" name="pinCode" className="form-control" value={formData.pinCode} onChange={handleChange} required />
                    </div>

                  </div>

                  <hr />
                  <h5 className="text-dark mb-3">4. Additional Information</h5>

                  <div className="row g-3">

                    <div className="col-md-6">
                      <label className="form-label">Profile Picture</label>
                      <input type="file" className="form-control" accept="image/*" onChange={handleImage} />
                      {preview && <img src={preview} alt="Profile Preview" className="img-thumbnail mt-2" style={{ width: "120px", height: "120px", objectFit: "cover" }} />}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Alternate Mobile Number</label>
                      <input type="tel" name="alternateMobile" className="form-control" value={formData.alternateMobile} onChange={handleChange} />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Security Question</label>
                      <select name="securityQuestion" className="form-select" value={formData.securityQuestion} onChange={handleChange}>
                        <option value="">Select Security Question</option>
                        <option value="What is your birthplace?">What is your birthplace?</option>
                        <option value="What is your first school name?">What is your first school name?</option>
                        <option value="What is your childhood nickname?">What is your childhood nickname?</option>
                      </select>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Security Answer</label>
                      <input type="text" name="securityAnswer" className="form-control" value={formData.securityAnswer} onChange={handleChange} />
                    </div>

                  </div>

                  <hr />
                  <h5 className="text-dark mb-3">5. Account Preferences</h5>

                  <div className="row g-3">

                    <div className="col-md-6">
                      <label className="form-label">Preferred Language</label>
                      <select name="preferredLanguage" className="form-select" value={formData.preferredLanguage} onChange={handleChange}>
                        <option value="English">English</option>
                        <option value="Hindi">Hindi</option>
                      </select>
                    </div>

                    <div className="col-12">
                      <div className="form-check">
                        <input type="checkbox" name="isTermsAccepted" className="form-check-input" checked={formData.isTermsAccepted} onChange={handleChange} id="terms" required />
                        <label className="form-check-label" htmlFor="terms">I accept Terms and Conditions *</label>
                      </div>
                    </div>

                  </div>

                  <hr />
                  <div className="d-grid">
                    <button type="submit" className="btn btn-secondary btn-md">Create Account</button>
                  </div>
                </form>

                <div className="text-center mt-3">
                  <span>Have an account? </span>
                  <a href="/login">LOG IN</a>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Signup;