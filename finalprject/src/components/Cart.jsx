function Cart({
  cart,
  increaseQty,
  decreaseQty,
  removeItem,
  total,
  clearCart,
  confirmOrder
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Cart</h2>

      {cart.map(item => (
        <div key={item.id} className="flex justify-between mb-3">
          <div>
            <p>{item.name}</p>
            <p>₦{item.price}</p>
          </div>

          <div className="flex gap-2 items-center">
            <button onClick={() => decreaseQty(item.id)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => increaseQty(item.id)}>+</button>
            <button
              onClick={() => removeItem(item.id)}
              className="text-red-500"
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <h3 className="font-bold mt-4">
        Total: ₦{total}
      </h3>

      <div className="flex gap-3 mt-3">
        <button
          onClick={confirmOrder}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Confirm Order
        </button>

        <button
          onClick={clearCart}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Clear Cart
        </button>
      </div>
    </div>
  );
}

export default Cart;