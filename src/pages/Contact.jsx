import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">

      <div className="contact-header">
        <h1>Contact TechStore</h1>
        <p>
          Have questions about our products? Our expert support team
          is here to help you with your queries.
        </p>
      </div>


      <div className="contact-wrapper">

        {/* Contact Information */}
        <div className="contact-info">

          <h2>Get In Touch</h2>

          <div className="info-box">
            <h3>📍 Address</h3>
            <p>
              TechStore Electronics,<br />
              Pune, Maharashtra, India
            </p>
          </div>

          <div className="info-box">
            <h3>📞 Phone</h3>
            <p>+91 98765 43210</p>
          </div>

          <div className="info-box">
            <h3>✉ Email</h3>
            <p>support@techstore.com</p>
          </div>

          <div className="info-box">
            <h3>🕒 Working Hours</h3>
            <p>
              Monday - Saturday<br />
              10:00 AM - 7:00 PM
            </p>
          </div>

        </div>


        {/* Contact Form */}
        <div className="contact-form-card">

          <h2>Send Us A Message</h2>

          <form>

            <input
              type="text"
              placeholder="Your Full Name"
            />

            <input
              type="email"
              placeholder="Your Email Address"
            />

            <input
              type="text"
              placeholder="Subject"
            />

            <textarea
              rows="5"
              placeholder="Write your message..."
            ></textarea>


            <button>
              Send Message
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Contact;