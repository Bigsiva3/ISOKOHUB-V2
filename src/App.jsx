import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import { supabase } from "./supabase";
import { useCart } from "./context/CartContext";

import "./Navbar.css";

import Home from "./Home";
import ProductList from "./ProductList";
import ProductDetails from "./ProductDetails";
import AddProduct from "./AddProduct";
import EditProduct from "./EditProduct";

import Cart from "./Cart";
import Checkout from "./Checkout";

import Wishlist from "./Wishlist";

import Profile from "./Profile";
import MyOrders from "./MyOrders";
import OrderDetails from "./OrderDetails";

import AdminDashboard from "./AdminDashboard";

import Login from "./pages/Login";
import Register from "./pages/Register";

import ProtectedRoute from "./ProtectedRoute";
function App() {
  const [session, setSession] = useState(null);

  const { cartItems } = useCart();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
  }

  return (
    <BrowserRouter>

      <nav className="navbar">

        <Link to="/" className="logo">
          ISO<span>KOHUB</span>
        </Link>

        <Link to="/products">
          📦 Products
        </Link>

        <Link to="/add">
          ➕ Sell
        </Link>

        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Search products..."
          />
        </div>

        <Link to="/wishlist">
          ❤️ Wishlist
        </Link>

        <Link
          to="/cart"
          style={{ position: "relative" }}
        >
          🛒 Cart

          {cartItems.length > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-10px",
                right: "-18px",
                background: "red",
                color: "white",
                borderRadius: "50%",
                width: "22px",
                height: "22px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "12px",
                fontWeight: "bold",
              }}
            >
              {cartItems.length}
            </span>
          )}

        </Link>

        <Link to="/my-orders">
          📦 Orders
        </Link>

        <Link to="/profile">
          👤 Profile
        </Link>

        <Link to="/admin">
          📊 Admin
        </Link>

        {!session ? (
          <>
            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>
          </>
        ) : (
          <>
            <span className="user-email">
              {session.user.email}
            </span>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        )}

      </nav>

      <Routes>

  <Route path="/" element={<Home />} />

  <Route path="/products" element={<ProductList />} />

  <Route path="/product/:id" element={<ProductDetails />} />

  <Route
    path="/add"
    element={
      <ProtectedRoute session={session}>
        <AddProduct />
      </ProtectedRoute>
    }
  />

  <Route
    path="/edit/:id"
    element={
      <ProtectedRoute session={session}>
        <EditProduct />
      </ProtectedRoute>
    }
  />

  <Route path="/cart" element={<Cart />} />

  <Route
    path="/wishlist"
    element={
      <ProtectedRoute session={session}>
        <Wishlist />
      </ProtectedRoute>
    }
  />

  <Route
    path="/checkout"
    element={
      <ProtectedRoute session={session}>
        <Checkout />
      </ProtectedRoute>
    }
  />

  <Route
    path="/my-orders"
    element={
      <ProtectedRoute session={session}>
        <MyOrders />
      </ProtectedRoute>
    }
  />

  <Route
    path="/order/:id"
    element={
      <ProtectedRoute session={session}>
        <OrderDetails />
      </ProtectedRoute>
    }
  />

  <Route
    path="/profile"
    element={
      <ProtectedRoute session={session}>
        <Profile />
      </ProtectedRoute>
    }
  />

  <Route path="/admin" element={<AdminDashboard />} />

  <Route path="/admin/order/:id" element={<OrderDetails />} />

  <Route path="/login" element={<Login />} />

  <Route path="/register" element={<Register />} />

</Routes>
    </BrowserRouter>
  );
}

export default App;