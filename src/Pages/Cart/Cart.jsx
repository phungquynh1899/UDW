import { useSelector } from "react-redux";

import CartItem from "./CartItem";
function Cart() {
  //lấy cartLíst từ store ra 
  const { cartList, totalPrices } = useSelector(state => state.cart)

  return (
    <>
      <section className="container-fluid">
        <div className="h-100 py-5">
          <div className="row d-flex justify-content-center align-items-center h-100">
            <div className="col">
              <div className="table">
                <table className="table">
                  <thead>
                    <tr>
                      <th scope="col" className="h5">Shopping Bag</th>
                      <th scope="col">Quantity</th>
                      <th scope="col">Price</th>
                      <th scope="col">Remove</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartList.map(item => {
                      return (
                        <CartItem valueOfItem={item} key={item.id} />
                      )
                    })}
                  </tbody>
                </table>
              </div>
              <div className="card shadow-2-strong mb-5 mb-lg-0" style={{ borderRadius: "16px" }}>
                <div className="card-body p-4">
                  <div className="row">
                    <div className="col-lg-6">
                      <div className="discount__content">
                        <h6>Discount codes</h6>
                        <form action="#">
                          <input type="text" placeholder="Enter your coupon code" />
                          <button type="submit" className="site-btn">Apply</button>
                        </form>
                      </div>
                    </div>
                    <div className="col-lg-4 offset-lg-2">
                      <div className="cart__total__procced">
                        <h6>Cart total</h6>
                        <ul>
                          <li>Subtotal <span>$ {(totalPrices).toFixed(2)}</span></li>
                          <li>Total <span>$ {(totalPrices).toFixed(2)}</span></li>
                        </ul>
                        <a href="#" className="primary-btn">Proceed to checkout</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
export default Cart;