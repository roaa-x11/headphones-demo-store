import { Container, Row, Col, Form, InputGroup, Button } from "react-bootstrap";
import {
  FaFacebookF,
  FaTwitter,
  FaGooglePlusG,
  FaPinterest,
  FaLinkedinIn,
  FaRegEnvelope,
} from "react-icons/fa";
import logo from "../../assets/images/logo.png";

const companyLinks = [
  { label: "About Us", to: "/#about" },
  { label: "Features", to: "/#features" },
  { label: "Design", to: "/#design" },
];

const usefulLinks = [
  { label: "Gallery", to: "/#about" },
  { label: "Color", to: "/#colors" },
  { label: "Quick Order", to: "/#product" },
];

const followLinks = ["Facebook", "Twitter", "Google Plus"];

const socialIcons = [
  FaFacebookF,
  FaTwitter,
  FaGooglePlusG,
  FaPinterest,
  FaLinkedinIn,
];

const Footer = () => (
  <footer className="bg-light border-top pt-5">
    <Container>
      <Row className="pb-5">
      
        <Col xs={12} md={6} lg={3} className="mb-4">
          <img
            src={logo}
            alt="LeadGen"
            style={{ height: "48px", width: "auto" }}
            className="mb-3"
          />
          <p className="text-secondary">
            301 The Greenhouse, Custard Factory, London, E2 8DY.
          </p>
          <div className="d-flex gap-3 mt-4">
            {socialIcons.map((Icon, i) => (
              <span key={i} className="text-dark" style={{ cursor: "pointer" }}>
                <Icon />
              </span>
            ))}
          </div>
        </Col>

        {/* Company */}
        <Col xs={6} md={3} lg={2} className="mb-4">
          <h6 className="mb-3">Company</h6>
          <ul className="list-unstyled">
            {companyLinks.map((item) => (
              <li key={item.label} className="mb-2">
                <a
                  href={item.to}
                  className="text-secondary text-decoration-none footer-link"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </Col>

        {/* Useful Links */}
        <Col xs={6} md={3} lg={2} className="mb-4">
          <h6 className="mb-3">Useful Links</h6>
          <ul className="list-unstyled">
            {usefulLinks.map((item) => (
              <li key={item.label} className="mb-2">
                <a
                  href={item.to}
                  className="text-secondary text-decoration-none footer-link"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </Col>

        {/* Follow Us */}
        <Col xs={6} md={6} lg={2} className="mb-4">
          <h6 className="mb-3">Follow Us</h6>
          <ul className="list-unstyled">
            {followLinks.map((label) => (
              <li key={label} className="mb-2">
                <span
                  className="text-secondary footer-link"
                  style={{ cursor: "pointer" }}
                >
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </Col>

        {/* Newsletter */}
        <Col xs={12} md={6} lg={3} className="mb-4">
          <h6 className="mb-3">Newsletter Signup</h6>
          <p className="text-secondary">
            Sign up for the latest news &amp; offers.
          </p>
          <InputGroup>
            <Form.Control
              type="email"
              placeholder="Your email address"
              className="bg-white"
            />
            <Button variant="light" className="border bg-white text-secondary">
              <FaRegEnvelope />
            </Button>
          </InputGroup>
        </Col>
      </Row>

      {/* copyright */}
      <hr className="m-0" />
      <p className="text-center text-secondary py-4 mb-0 fs-4">© 2026 ROAA ALALI</p>
    </Container>
  </footer>
);

export default Footer;