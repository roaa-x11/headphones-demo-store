import { useContext } from "react";
import { Button } from "react-bootstrap";
import { FaChevronRight } from "react-icons/fa";
import { CartContext } from "../../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="product-card text-center d-flex flex-column align-items-center">
      <img
        src={product.image}
        alt={product.name}
        className="img-fluid mb-4"
        style={{ maxHeight: "300px", objectFit: "contain" }}
      />

      <h6 className="fw-normal text-uppercase mb-1">{product.name}</h6>
      <p className="text-secondary mb-2">{product.description}</p>

      <div className="fw-bold fs-5 mb-3">
        ${product.price}
        <del className="ms-3">${product.oldPrice}</del>
      </div>

      <Button
        onClick={() => addToCart(product)}
        className="btn-buy rounded-pill px-4 py-2 mb-5"
      >
        BUY NOW <FaChevronRight size={10} />
      </Button>
    </div>
  );
};

export default ProductCard;