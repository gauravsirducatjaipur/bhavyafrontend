import React from 'react'

function Services() {
  return (
    <>
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Our Services</h2>
          <p className="text-muted">
            We provide the best shopping experience for our customers.
          </p>
        </div>

        <div className="row g-4">

          <div className="col-md-6 col-lg-4">
            <div className="card h-100 border-0 shadow-sm text-center p-4">
              <i className="fa-solid fa-truck-fast text-primary fs-1 mb-3"></i>
              <h5 className="fw-bold">Fast Delivery</h5>
              <p className="text-muted mb-0">
                Get your orders delivered quickly and safely right to your doorstep.
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="card h-100 border-0 shadow-sm text-center p-4">
              <i className="fa-solid fa-shield-halved text-success fs-1 mb-3"></i>
              <h5 className="fw-bold">Secure Payments</h5>
              <p className="text-muted mb-0">
                Enjoy safe and secure payment options for every transaction.
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="card h-100 border-0 shadow-sm text-center p-4">
              <i className="fa-solid fa-rotate-left text-warning fs-1 mb-3"></i>
              <h5 className="fw-bold">Easy Returns</h5>
              <p className="text-muted mb-0">
                Hassle-free returns and exchanges for a convenient shopping experience.
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="card h-100 border-0 shadow-sm text-center p-4">
              <i className="fa-solid fa-headset text-danger fs-1 mb-3"></i>
              <h5 className="fw-bold">24/7 Support</h5>
              <p className="text-muted mb-0">
                Our support team is always ready to help with your questions.
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="card h-100 border-0 shadow-sm text-center p-4">
              <i className="fa-solid fa-tags text-info fs-1 mb-3"></i>
              <h5 className="fw-bold">Best Deals</h5>
              <p className="text-muted mb-0">
                Discover amazing deals, discounts, and affordable prices every day.
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="card h-100 border-0 shadow-sm text-center p-4">
              <i className="fa-solid fa-star text-warning fs-1 mb-3"></i>
              <h5 className="fw-bold">Quality Products</h5>
              <p className="text-muted mb-0">
                Shop quality products selected to meet your everyday needs.
              </p>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Services