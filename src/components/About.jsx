import React from 'react'
import { Link } from 'react-router-dom'

function About() {
  return (
    <>
      {/* Hero Section */}
      <div className="bg-dark text-white py-5">
        <div className="container text-center py-3">
          <h1 className="fw-bold">About Us</h1>
          <p className="lead mb-0">
            Making online shopping simple, convenient and enjoyable.
          </p>
        </div>
      </div>

      {/* Introduction Section */}
      <div className="container py-5">
        <div className="row align-items-center g-4">

          <div className="col-md-6">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
              className="img-fluid rounded shadow"
              alt="Online shopping store"
            />
          </div>

          <div className="col-md-6">
            <h2 className="fw-bold">Who We Are</h2>
            <p className="text-muted">
              Welcome to our online store, your one-stop destination for quality
              products at affordable prices. We believe shopping should be simple,
              convenient and enjoyable for everyone.
            </p>

            <p className="text-muted">
              Our goal is to bring a wide range of products to your fingertips
              with a smooth shopping experience, secure payments and reliable
              customer support.
            </p>

            <Link to="/products" className="btn btn-dark mt-2">
              Explore Products
            </Link>
          </div>

        </div>
      </div>

      {/* Mission Section */}
      <div className="bg-light py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-3">Our Mission</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: "750px" }}>
            Our mission is to make quality shopping accessible to everyone by
            offering great products, competitive prices, dependable service and
            a customer-first experience at every step.
          </p>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Why Choose Us?</h2>
          <p className="text-muted">
            We focus on making every shopping experience better.
          </p>
        </div>

        <div className="row g-4">

          <div className="col-md-6 col-lg-3">
            <div className="card border-0 shadow-sm h-100 text-center p-4">
              <i className="fa-solid fa-medal text-warning fs-1 mb-3"></i>
              <h5 className="fw-bold">Quality Products</h5>
              <p className="text-muted mb-0">
                Carefully selected products with quality you can trust.
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="card border-0 shadow-sm h-100 text-center p-4">
              <i className="fa-solid fa-wallet text-success fs-1 mb-3"></i>
              <h5 className="fw-bold">Affordable Prices</h5>
              <p className="text-muted mb-0">
                Great value products at prices that fit your budget.
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="card border-0 shadow-sm h-100 text-center p-4">
              <i className="fa-solid fa-truck-fast text-primary fs-1 mb-3"></i>
              <h5 className="fw-bold">Fast Delivery</h5>
              <p className="text-muted mb-0">
                Reliable delivery to get your orders to you on time.
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="card border-0 shadow-sm h-100 text-center p-4">
              <i className="fa-solid fa-heart text-danger fs-1 mb-3"></i>
              <h5 className="fw-bold">Customer First</h5>
              <p className="text-muted mb-0">
                Your satisfaction and trust are always our priority.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-dark text-white py-5">
        <div className="container text-center">
          <h2 className="fw-bold">Start Shopping Today!</h2>
          <p className="text-light">
            Discover amazing products and great deals waiting for you.
          </p>
          <Link to="/products" className="btn bg-white mt-2 px-4">
            Shop Now
          </Link>
        </div>
      </div>
    </>
  )
}

export default About