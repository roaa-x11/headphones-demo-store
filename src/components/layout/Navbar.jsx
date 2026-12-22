import { useContext } from "react";
import { Link } from "react-router-dom";
import { Navbar as BsNavbar, Nav, Container, Badge } from "react-bootstrap";
import { FaShoppingCart } from "react-icons/fa";
import { CartContext } from "../../context/CartContext";
import logoWhite from "../../assets/images/logoWhite.png";

const Navbar = () => {
  const { totalItems } = useContext(CartContext);

  return (
    <BsNavbar
      expand="lg"
      fixed="top"
      className="shadow-sm py-3"
      style={{ background: "#000" }}
    >
      <Container>
        <BsNavbar.Brand as={Link} to="/">
          <img
            src={logoWhite}
            alt="LeadGen"
            style={{ height: "40px", width: "auto" }}
          />
        </BsNavbar.Brand>

        <BsNavbar.Toggle aria-controls="main-nav" className="bg-light" />

        <BsNavbar.Collapse id="main-nav">
          <Nav className="ms-auto align-items-lg-center">
            <Nav.Link href="/#about" className="text-light">
              ABOUT US
            </Nav.Link>
            <Nav.Link href="/#features" className="text-light">
              FEATURES
            </Nav.Link>
            <Nav.Link href="/#colors" className="text-light">
              COLORS
            </Nav.Link>
            <Nav.Link href="/#design" className="text-light">
              DESIGN
            </Nav.Link>
            <Nav.Link href="/#reviews" className="text-light">
              REVIEWS
            </Nav.Link>
            <Nav.Link href="/#product" className="text-light">
              PRODUCT
            </Nav.Link>

            <Nav.Link as={Link} to="/checkout" className="text-light">
              <span className="position-relative d-inline-flex align-items-center gap-1">
                <FaShoppingCart /> Cart
                {totalItems > 0 && (
                  <Badge
                    pill
                    bg="danger"
                    className="position-absolute top-0 start-100 translate-middle"
                    style={{ fontSize: "0.7rem" }}
                  >
                    {totalItems}
                  </Badge>
                )}
              </span>
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/products"
              className="bg-white text-dark fw-bold small px-3 ms-lg-3 my-2 my-lg-0 rounded-3"
            >
              BUY NOW
            </Nav.Link>
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
};

export default Navbar;