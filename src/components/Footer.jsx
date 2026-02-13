import './footer.css'
export default function Footer() {
  return (
    <footer>
      <section>

        {/* Brand Section */}
        <div>
          <h2>Everything</h2>
          <p>Your trusted e-commerce platform for quality products.</p>
        </div>

        {/* Quick Links */}
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>Shop</li>
            <li>Categories</li>
            <li>Orders</li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h4>Customer Support</h4>
          <ul>
            <li>FAQ</li>
            <li>Returns</li>
            <li>Shipping</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4>Contact Us</h4>
          <p>Email: support@tony.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: India</p>
        </div>

      </section>

      {/* Social Media */}
      <section>
        <h4>Follow Us</h4>

        <a href="#" aria-label="Facebook">
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path d="M22 12a10 10 0 1 0-11.6 9.9v-7h-2v-3h2V9.5c0-2 1.2-3.1 3-3.1.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2V12h2.3l-.4 3h-1.9v7A10 10 0 0 0 22 12z" />
          </svg>
        </a>

        <a href="#" aria-label="Instagram">
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2z" />
          </svg>
        </a>

        <a href="#" aria-label="Twitter">
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path d="M22 5.9c-.8.4-1.6.6-2.5.8a4.2 4.2 0 0 0 1.8-2.3 8.4 8.4 0 0 1-2.7 1 4.2 4.2 0 0 0-7.2 3.8A12 12 0 0 1 3 4.8a4.2 4.2 0 0 0 1.3 5.6c-.7 0-1.4-.2-2-.5v.1a4.2 4.2 0 0 0 3.4 4.1c-.6.2-1.3.2-1.9.1a4.2 4.2 0 0 0 3.9 2.9A8.4 8.4 0 0 1 2 19.5a12 12 0 0 0 6.5 1.9c7.8 0 12-6.5 12-12v-.6c.8-.6 1.5-1.3 2-2.1z" />
          </svg>
        </a>
      </section>

      {/* Payment Methods */}
      <section>
        <h4>We Accept</h4>
        <span>Visa</span>
        <span>MasterCard</span>
        <span>Google Pay</span>
        <span>PayPal</span>
      </section>

      {/* Copyright */}
      <section>
        <p>© {new Date().getFullYear()} Tony E-Commerce. All rights reserved.</p>
      </section>

    </footer>
  )
}