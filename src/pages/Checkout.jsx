import { useContext, useState } from "react";
import { Form, Button, Card, Alert } from "react-bootstrap";
import Cart from "../components/cart/Cart";
import { CartContext } from "../context/CartContext";

const Checkout = () => {
  const { cart, clearCart } = useContext(CartContext);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState(false);
  const [ordered, setOrdered] = useState(false);

  const handleOrder = () => {
    if (name === "" || phone === "" || address === "") {
      setError(true);
      return;
    }
    clearCart();
    setOrdered(true);
  };

  if (ordered) {
    return (
      <div className="container mt-5">
        <Alert variant="success" className="text-center">
          Thank you! Your order has been placed.
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <Cart />

      {cart.length > 0 && (
        <Card className="mt-4 mb-5 shadow-sm">
          <Card.Body>
            <h5 className="mb-3">Delivery Information</h5>

            {error && (
              <Alert variant="danger">Please fill in all fields.</Alert>
            )}

            <div>
              <Form.Group className="mb-3">
                <Form.Label>Full Name</Form.Label>
                <Form.Control
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Phone</Form.Label>
                <Form.Control
                  type="tel"
                  
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Address</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </Form.Group>

              <Button variant="success" onClick={handleOrder}>
                Place Order
              </Button>
            </div>
          </Card.Body>
        </Card>
      )}
    </div>
  );
};

export default Checkout;