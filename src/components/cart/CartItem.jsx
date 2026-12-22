import { useContext } from "react";
import { Button, ListGroup, Form, Row, Col } from "react-bootstrap";
import { FaTrash } from "react-icons/fa";
import { CartContext } from "../../context/CartContext";

const CartItem = ({ item }) => {
  const { removeFromCart, updateQuantity } = useContext(CartContext);

  return (
    <ListGroup.Item className="border-0 shadow-sm rounded-4 mb-3 py-3 px-3">
      <Row className="align-items-center text-center text-md-start">
        <Col md={4} className="d-flex align-items-center gap-3">
          <img
            src={item.image}
            alt={item.name}
            style={{ width: "60px", height: "60px", objectFit: "contain" }}
          />
          <div className="fw-semibold">{item.name}</div>
        </Col>

        <Col md={3} className="my-2 my-md-0">
          <Form.Control
            type="number"
            min="1"
            value={item.quantity}
            onChange={(e) =>
              updateQuantity(item.id, parseInt(e.target.value) || 1)
            }
            className="rounded-pill text-center"
            style={{ maxWidth: "80px" }}
          />
        </Col>

        <Col md={3} className="fw-bold text-primary">
          ${(item.price * item.quantity).toFixed(2)}
        </Col>

        <Col md={2}>
          <Button
            variant="outline-danger"
            size="sm"
            className="rounded-pill"
            onClick={() => removeFromCart(item.id)}
          >
            <FaTrash /> Remove
          </Button>
        </Col>
      </Row>
    </ListGroup.Item>
  );
};

export default CartItem;