function ProductCard({ product, addToCart }) {
  return (
    <div className="border p-4 rounded shadow">
      <img src={product.image} alt={product.name} />
      <h2 className="font-semibold mt-2">{product.name}</h2>
      <p>₦{product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="bg-blue-500 text-white px-4 py-2 mt-2 rounded"
      >
        Add to Cart
      </button>
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-lg"
      />
    </div>
  );
}

export default ProductCard;
