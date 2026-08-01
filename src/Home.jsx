import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "./supabase";

function Home() {
  const [products, setProducts] = useState([]);

  const categories = [
    { icon: "📱", name: "Phones" },
    { icon: "💻", name: "Computers" },
    { icon: "🚗", name: "Cars" },
    { icon: "🏍️", name: "Motorcycles" },
    { icon: "🏠", name: "Houses" },
    { icon: "🛋️", name: "Furniture" },
    { icon: "👕", name: "Fashion" },
    { icon: "📦", name: "More" },
  ];

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("id", { ascending: false })
      .limit(8);

    if (!error) {
      setProducts(data || []);
    }
  }

  return (
    <div>
      {/* HERO */}
      <section
        style={{
          background: "linear-gradient(135deg,#2563eb,#1e40af)",
          color: "white",
          padding: "100px 20px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "60px", marginBottom: "20px" }}>
          Welcome to ISOKOHUB
        </h1>

        <p
          style={{
            fontSize: "26px",
            maxWidth: "850px",
            margin: "auto",
          }}
        >
          Rwanda's trusted online marketplace for buying and selling new and
          used products.
        </p>

        <div
          style={{
            marginTop: "40px",
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <Link to="/products">
            <button
              style={{
                padding: "18px 45px",
                background: "#facc15",
                border: "none",
                borderRadius: "10px",
                fontSize: "20px",
                cursor: "pointer",
              }}
            >
              Shop Now
            </button>
          </Link>

          <Link to="/add">
            <button
              style={{
                padding: "18px 45px",
                background: "transparent",
                color: "white",
                border: "2px solid white",
                borderRadius: "10px",
                fontSize: "20px",
                cursor: "pointer",
              }}
            >
              Sell Product
            </button>
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: "70px 30px" }}>
        <h2
          style={{
            textAlign: "center",
            fontSize: "40px",
            marginBottom: "50px",
          }}
        >
          Popular Categories
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: "25px",
          }}
        >
          {categories.map((cat) => (
            <div
              key={cat.name}
              style={{
                background: "white",
                borderRadius: "15px",
                padding: "40px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,.08)",
              }}
            >
              <div style={{ fontSize: "55px" }}>{cat.icon}</div>
              <h3>{cat.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section
        style={{
          padding: "70px 30px",
          background: "#f8fafc",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "40px",
            marginBottom: "40px",
          }}
        >
          Featured Products
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
            gap: "25px",
          }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              style={{
                background: "white",
                borderRadius: "15px",
                overflow: "hidden",
                boxShadow: "0 8px 20px rgba(0,0,0,.08)",
              }}
            >
              <img
                src={
                  product.image_url ||
                  "https://via.placeholder.com/400x300?text=No+Image"
                }
                alt={product.name}
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                }}
              />

              <div style={{ padding: "20px" }}>
                <h3>{product.name}</h3>

                <p
                  style={{
                    color: "green",
                    fontSize: "22px",
                    fontWeight: "bold",
                  }}
                >
                  {Number(product.price).toLocaleString()} RWF
                </p>

                <Link to={`/product/${product.id}`}>
                  <button
                    style={{
                      width: "100%",
                      marginTop: "15px",
                      padding: "12px",
                      background: "#2563eb",
                      color: "white",
                      border: "none",
                      borderRadius: "8px",
                      cursor: "pointer",
                    }}
                  >
                    View Product
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section
        style={{
          background: "#1e293b",
          color: "white",
          padding: "70px 20px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            textAlign: "center",
            gap: "30px",
          }}
        >
          <div>
            <h1>10,000+</h1>
            <p>Products</p>
          </div>

          <div>
            <h1>5,000+</h1>
            <p>Happy Customers</p>
          </div>

          <div>
            <h1>500+</h1>
            <p>Trusted Sellers</p>
          </div>

          <div>
            <h1>24/7</h1>
            <p>Support</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;