import { Link } from "react-router";
function DigiCartModel({ cartItems, updateQuantity, removeCartItem }) {
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const callAlert = () => {
    alert("Please Login to Place Order..");
  };
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="w-[90%] lg:w-[80%] mx-auto py-8">
        <div className="flex items-center justify-between mb-8 sticky top-0 z-50">
          <h1 className="text-3xl font-bold">DigiMart Cart</h1>
          <Link
            to="/"
            className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2"
          >
            <i className="fa-solid fa-arrow-left"></i>
            Continue Shopping
          </Link>
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-16 text-center">
            <i className="fa-solid fa-cart-shopping text-6xl text-gray-300 mb-4"></i>
            <p className="text-2xl font-semibold text-gray-700 mb-2">
              Your cart is empty
            </p>
            <p className="text-gray-500 mb-6">
              Add some products to get started!
            </p>
            <Link
              to="/"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-lg shadow-md p-6 flex flex-col sm:flex-row items-center gap-4 hover:shadow-lg transition-shadow"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-24 h-24 object-contain"
                  />

                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-orange-600 font-bold text-xl">
                      Rs.{item.price}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-10 h-10 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded-full font-bold text-lg transition"
                    >
                      -
                    </button>
                    <span className="font-semibold text-xl w-12 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-10 h-10 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded-full font-bold text-lg transition"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-center sm:text-right min-w-[120px]">
                    <p className="font-bold text-xl mb-2">
                      Rs.{(item.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      onClick={() => removeCartItem(item.id)}
                      className="text-red-500 hover:text-red-700 font-medium transition"
                    >
                      <i className="fa-solid fa-trash mr-1"></i>
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal ({cartItems.length} items)</span>
                    <span className="font-semibold">
                      Rs.{totalAmount.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Shipping</span>
                    <span className="font-semibold text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Tax</span>
                    <span className="font-semibold">Rs.0.00</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span className="text-orange-600">
                      Rs.{totalAmount.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={callAlert}
                  className="w-full bg-green-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-green-700 transition-colors mb-3"
                >
                  Checkout ({cartItems.length} items)
                </button>

                <Link
                  to="/"
                  className="block text-center text-blue-600 hover:text-blue-800 font-medium"
                >
                  ← Continue Shopping
                </Link>

                <div className="mt-6 pt-6 border-t">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <i className="fa-solid fa-shield-halved text-green-600 text-xl"></i>
                    <span>Secure Checkout</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600 mt-2">
                    <i className="fa-solid fa-truck text-blue-600 text-xl"></i>
                    <span>Free Shipping on all orders</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
export default DigiCartModel;
