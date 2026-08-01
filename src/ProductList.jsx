import { useEffect, useState } from "react";
import { supabase } from "./supabase";

import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import ProductCard from "./components/ProductCard";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      console.log(error);
    } else {
      setProducts(data || []);
    }
  }

  const categories = [
    "All",
    "Telephone",
    "Computer",
    "Imodoka",
    "Moto",
    "Inzu",
    "Ibikoresho byo mu rugo",
    "Imyenda",
    "Ibindi",
  ];

  let filteredProducts = products.filter((product) => {
    const matchSearch = product.name
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchSearch && matchCategory;
  });

  if (sortBy === "low") {
    filteredProducts.sort(
      (a, b) => Number(a.price) - Number(b.price)
    );
  }

  if (sortBy === "high") {
    filteredProducts.sort(
      (a, b) => Number(b.price) - Number(a.price)
    );
  }
    return (
    <div className="max-w-7xl mx-auto px-6 py-8">

      <div className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-gray-800">
          🛍️ Browse Products
        </h1>

        <p className="mt-3 text-gray-500">
          Find the best products from trusted sellers across Rwanda.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3 mb-8">

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
        >
          <option value="newest">
            🆕 Newest
          </option>

          <option value="low">
            💰 Price: Low → High
          </option>

          <option value="high">
            💎 Price: High → Low
          </option>
        </select>

      </div>

      <div className="flex justify-between items-center mb-8">

        <h2 className="text-xl font-bold text-gray-700">
          Products Found
        </h2>

        <span className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
          {filteredProducts.length} Products
        </span>

      </div>
            {filteredProducts.length === 0 ? (

        <div className="bg-white rounded-2xl shadow p-16 text-center">

          <div className="text-7xl mb-6">
            📦
          </div>

          <h2 className="text-3xl font-bold text-gray-700">
            No Products Found
          </h2>

          <p className="mt-4 text-gray-500">
            Try another search or choose a different category.
          </p>

        </div>

      ) : (

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {filteredProducts.map((product) => (

            <ProductCard
              key={product.id}
              product={product}
            />

          ))}

        </div>

      )}

    </div>
  );
}

export default ProductList;