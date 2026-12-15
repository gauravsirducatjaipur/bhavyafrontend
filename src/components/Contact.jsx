import React from 'react'

function Contact() {
  return (
    <>
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Contact Us</h2>
          <p className="text-muted">
            Have a question, suggestion or enquiry? We'd love to hear from you.
          </p>
        </div>

        <div className="row g-4">

          {/* Contact Information */}
          <div className="col-md-4">
            <div className="bg-dark text-white rounded p-4 h-100">
              <h4 className="mb-4">Get in Touch</h4>

              <div className="mb-4">
                <i className="fa-solid fa-location-dot text-warning me-2"></i>
                <strong>Address</strong>
                <p className="text-light mt-2">
                  Jaipur, Rajasthan, India
                </p>
              </div>

              <div className="mb-4">
                <i className="fa-solid fa-phone text-warning me-2"></i>
                <strong>Phone</strong>
                <p className="text-light mt-2">+91 98765 43210</p>
              </div>

              <div className="mb-4">
                <i className="fa-solid fa-envelope text-warning me-2"></i>
                <strong>Email</strong>
                <p className="text-light mt-2">support@shop.com</p>
              </div>

              <div>
                <i className="fa-solid fa-clock text-warning me-2"></i>
                <strong>Working Hours</strong>
                <p className="text-light mt-2">
                  Monday - Saturday
                  <br />
                  10:00 AM - 6:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="col-md-8">
            <div className="card shadow-sm border-0 p-4">
              <h4 className="mb-4">Send an Enquiry</h4>

              <form>
                <div className="row g-3">

                  <div className="col-md-6">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="Enter your phone number"
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Subject</label>
                    <select className="form-select" required defaultValue="">
                      <option value="" disabled>Select enquiry type</option>
                      <option>Order Related</option>
                      <option>Product Information</option>
                      <option>Payment Issue</option>
                      <option>Return / Refund</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label">Message</label>
                    <textarea
                      className="form-control"
                      rows="5"
                      placeholder="Write your enquiry here..."
                      required
                    ></textarea>
                  </div>

                  <div className="col-12">
                    <button type="submit" className="btn btn-dark px-4 py-2">
                      <i className="fa-solid fa-paper-plane me-2"></i>
                      Submit Enquiry
                    </button>
                  </div>

                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </>

  )
}

export default Contact