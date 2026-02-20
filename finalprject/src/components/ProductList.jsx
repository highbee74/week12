import ProductCard from "./ProductCard";

function ProductList({ products, addToCart }) {
  return (
    <div className="grid md:grid-cols-3 gap-6 mb-10">
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
}

export default ProductList;