import React from "react";
import SendEnquiry from "./SendEnquiry";

export default function Contact() {
  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="bg-dark text-white text-center py-5">
        <div className="container">
          <h1 className="display-4 fw-bold">Contact Us</h1>
          <p className="lead">We’d love to hear from you</p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-5">
        <div className="container">
          <div className="row g-5">
            {/* Contact Information */}
            <div className="col-md-5">
              <h3 className="fw-bold mb-3">Get in Touch</h3>
              <p className="text-muted">
                Have questions about our collection or your order? Reach out to us
                and we’ll be happy to assist.
              </p>
              <ul className="list-unstyled mt-4">
                <li className="mb-3">
                  <i className="bi bi-geo-alt-fill me-2 text-dark"></i>
                  123 Luxury Lane, Banjara Hills, Hyderabad
                </li>
                <li className="mb-3">
                  <i className="bi bi-envelope-fill me-2 text-dark"></i>
                  support@luxethreads.com
                </li>
                <li className="mb-3">
                  <i className="bi bi-telephone-fill me-2 text-dark"></i>
                  +91 98765 43210
                </li>
              </ul>
              <div className="mt-4">
                <a href="#" className="me-3 text-dark">
                  <i className="bi bi-facebook fs-4"></i>
                </a>
                <a href="#" className="me-3 text-dark">
                  <i className="bi bi-instagram fs-4"></i>
                </a>
                <a href="#" className="me-3 text-dark">
                  <i className="bi bi-twitter fs-4"></i>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="col-md-7">
              <h3 className="fw-bold mb-3">Send Us a Message</h3>
              <SendEnquiry />
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      {/* <section className="py-5 bg-light">
        <div className="container text-center">
          <h3 className="fw-bold mb-4">Visit Our Store</h3>
          <div className="ratio ratio-16x9">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!..."
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Google Maps"
            ></iframe>
          </div>
        </div>
      </section> */}
    </div>
  );
}
