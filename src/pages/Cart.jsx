function Cart() {
  return (
    <div className="container cart-page">

      <h1>Your Shopping Cart</h1>

      <div className="cart-box">

        <h2>Your cart is currently empty</h2>

        <p>
          Explore our latest electronics collection and add your
          favorite products to your cart.
        </p>

        <div className="cart-features">

          <div>
            <h3>🛒 Easy Shopping</h3>
            <p>
              Add laptops, mobiles, and accessories with just one click.
            </p>
          </div>

          <div>
            <h3>🚚 Fast Delivery</h3>
            <p>
              Get your products delivered quickly and safely to your doorstep.
            </p>
          </div>

          <div>
            <h3>🔒 Secure Payment</h3>
            <p>
              Enjoy safe and secure payment options for every purchase.
            </p>
          </div>

        </div>

        <button className="shop-btn">
          Continue Shopping
        </button>

      </div>

    </div>
  );
}

export default Cart;