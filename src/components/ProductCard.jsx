import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">

      {/* Product Image */}
      <div className="relative">
        <img
          src={
            product.image_url ||
            "https://via.placeholder.com/400x300?text=No+Image"
          }
          alt={product.name}
          className="w-full h-56 object-cover"
        />

        <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
          {product.category || "General"}
        </span>

        <button className="absolute top-3 right-3 bg-white rounded-full w-10 h-10 shadow flex items-center justify-center hover:bg-red-50">
          ❤️
        </button>
      </div>

      {/* Product Info */}
      <div className="p-5">

        <h2 className="text-lg font-bold text-gray-800 line-clamp-1">
          {product.name}
        </h2>

        <p className="text-sm text-gray-500 mt-2 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center mt-3 text-yellow-500">
          ⭐⭐⭐⭐⭐
          <span className="text-gray-500 text-sm ml-2">(5.0)</span>
        </div>

        <h3 className="text-2xl font-bold text-green-600 mt-4">
          {Number(product.price).toLocaleString()} RWF
        </h3>

        <div className="grid grid-cols-2 gap-3 mt-5">

          <button className="bg-gray-100 hover:bg-gray-200 rounded-xl py-3 font-semibold">
            🛒 Cart
          </button>

          <Link to={`/product/${product.id}`}>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3 font-semibold">
              View
            </button>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;