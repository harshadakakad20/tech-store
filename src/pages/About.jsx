import "./About.css";

function About() {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <h1>About TechStore</h1>
        <p>
          Your trusted destination for premium electronics and
          innovative technology solutions.
        </p>
      </section>


      {/* About Content */}
      <section className="about-content">

        <div className="about-card">

          <h2>Who We Are</h2>

          <p>
            TechStore is a modern online electronics platform that provides
            high-quality laptops, smartphones, smart watches, headphones,
            and accessories at competitive prices.
            We focus on delivering the latest technology with a seamless
            shopping experience.
          </p>

        </div>


        <div className="about-card">

          <h2>Our Mission</h2>

          <p>
            Our mission is to make advanced technology accessible to everyone
            by providing reliable products, secure payments, and excellent
            customer support.
          </p>

        </div>

      </section>



      {/* Why Choose Us */}

      <section className="features">

        <h2>Why Choose TechStore?</h2>

        <div className="feature-grid">

          <div className="feature-box">
            <h3>🚀 Latest Technology</h3>
            <p>
              Discover the newest gadgets and electronics from trusted brands.
            </p>
          </div>


          <div className="feature-box">
            <h3>💎 Quality Products</h3>
            <p>
              We provide genuine and high-performance products.
            </p>
          </div>


          <div className="feature-box">
            <h3>🚚 Fast Delivery</h3>
            <p>
              Quick and safe delivery directly to your doorstep.
            </p>
          </div>


          <div className="feature-box">
            <h3>🔒 Secure Payment</h3>
            <p>
              Safe and secure payment options for every customer.
            </p>
          </div>

        </div>

      </section>



      {/* Stats */}

      <section className="stats">

        <div>
          <h2>500+</h2>
          <p>Products</p>
        </div>

        <div>
          <h2>10K+</h2>
          <p>Happy Customers</p>
        </div>

        <div>
          <h2>24/7</h2>
          <p>Customer Support</p>
        </div>

      </section>


    </div>
  );
}

export default About;