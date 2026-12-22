import { useContext } from "react";
import { Link } from "react-router-dom";
import { Card, Button } from "react-bootstrap";
import { CartContext } from "../../context/CartContext";
import CartItem from "./CartItem";

const Cart = () => {
  const { cart, totalPrice } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="text-center mt-5">
        <h2>Your cart is empty</h2>
        <Link to="/products">
          <Button className="mt-3 mb-5">Go to Products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h3 className="mb-4">Shopping Cart</h3>
      {cart.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}

      <Card className="mt-4">
        <Card.Body className="text-end">
          <h5>Total: ${totalPrice.toFixed(2)}</h5>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Cart;