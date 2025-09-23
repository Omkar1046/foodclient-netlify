import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="overlay">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="contact-form">
                <h2 className="form-title">Get in Touch</h2>
                <form>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <input
                        type="text"
                        className="form-control custom-input"
                        placeholder="First Name"
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <input
                        type="text"
                        className="form-control custom-input"
                        placeholder="Last Name"
                        required
                      />
                    </div>
                    <div className="col-md-12">
                      <input
                        type="email"
                        className="form-control custom-input"
                        placeholder="Email Address"
                        required
                      />
                    </div>
                    <div className="col-12">
                      <textarea
                        className="form-control custom-input"
                        rows="5"
                        placeholder="Your Message"
                        required></textarea>
                    </div>
                    <div className="col-12">
                      <button
                        className="btn-submit"
                        type="submit">
                        Send Message
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
