function Footer() {
  return (
    <footer
      style={{
        background: "#111827",
        color: "white",
        marginTop: "70px",
        padding: "50px 30px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "40px",
        }}
      >
        <div>
          <h2>ISOKOHUB</h2>

          <p>
            Rwanda's trusted online marketplace for buying and selling
            products.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>

          <p>Home</p>
          <p>Products</p>
          <p>Sell Product</p>
          <p>Wishlist</p>
        </div>

        <div>
          <h3>Support</h3>

          <p>Help Center</p>
          <p>Contact Us</p>
          <p>Privacy Policy</p>
          <p>Terms & Conditions</p>
        </div>

        <div>
          <h3>Contact</h3>

          <p>📍 Rwanda</p>
          <p>📧 support@isokohub.com</p>
          <p>📞 +250 7XX XXX XXX</p>
        </div>
      </div>

      <hr style={{ margin: "40px 0" }} />

      <p
        style={{
          textAlign: "center",
        }}
      >
        © 2026 ISOKOHUB. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;