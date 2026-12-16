import React, { useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:1300/user/login", formData);

      if (response.data.success) {
        toast.success("Login successful!");
        console.log("User Details:", response.data.user);

        // Save user details if required
        localStorage.setItem("user", JSON.stringify(response.data.user));
        // navigate("/");
        
      }
      else {
        toast.error(response.data.message);
      }
    }
    catch (error) {
      toast.error(error.response?.data?.message || "Invalid username or password");
    }
  };

  return (
    <>
      <Toaster position="top-right" />

      <div className="container py-5">

        <div className="row justify-content-center">
          <div className="col-md-5 col-lg-5">
            <div className="card shadow">
              <div className="card-header bg-dark text-white text-center">
                <h3 className="mb-0">Login</h3>
              </div>

              <div className="card-body p-4">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Username</label>
                    <input type="text" name="username" className="form-control" placeholder="Enter username" value={formData.username} onChange={handleChange} required />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input type="password" name="password" className="form-control" placeholder="Enter password" value={formData.password} onChange={handleChange} required />
                  </div>

                  <div className="my-4">
                    <button type="submit" className="btn btn-dark btn-sm px-5 d-block m-auto">Login</button>
                  </div>
                </form>

                <div className="text-center mt-3">
                  <span>Don't have an account? </span>
                  <a href="/register">Sign Up</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;