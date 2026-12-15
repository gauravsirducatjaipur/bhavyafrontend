import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-dark text-light">
      <div className="container py-5">
        <div className="row g-4">

          {/* Company Info */}
          <div className="col-lg-4 col-md-6">
            <h4 className="fw-bold text-secondary">Bhavya Sales</h4>
            <p className="text-light opacity-75">
              Welcome to Bhavya Sales. We are committed to providing
              quality products and reliable services to our customers.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-decoration-none text-light">
                  Home
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/gallery" className="text-decoration-none text-light">
                  Gallery
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/products" className="text-decoration-none text-light">
                  Products
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/services" className="text-decoration-none text-light">
                  Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Useful Links */}
          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold mb-3">Useful Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/about" className="text-decoration-none text-light">
                  About Us
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/contact" className="text-decoration-none text-light">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-lg-4 col-md-6">
            <h5 className="fw-bold mb-3">Contact Information</h5>

            <p className="mb-3">
              <i className="bi bi-geo-alt-fill text-warning me-2"></i>
              3, Narendra Nagar, New Sanganer Road,
              Sodala, Near Swej Farm, Jaipur
            </p>

            <p className="mb-3">
              <i className="bi bi-telephone-fill text-warning me-2"></i>
              <a
                href="tel:9587166111"
                className="text-light text-decoration-none"
              >
                9587166111
              </a>
            </p>
          </div>

        </div>
      </div>

      {/* Copyright */}
      <div className="border-top border-secondary">
        <div className="container py-3">
          <div className="row align-items-center text-center">
            <div className="col-12">
              <p className="mb-0 text-light opacity-75">
                &copy; {new Date().getFullYear()} Bhavya Sales.
                All Rights Reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer