import { useState } from "react";
import { Container, Row, Col, Image, Form, InputGroup, Button } from "react-bootstrap";
import { FaRegEnvelope } from "react-icons/fa";
import { reviews } from "../../data/reviews";

const Reviews = () => {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubscribe = () => {
    if (email.trim() === "") return;
    setSent(true);
    setEmail("");
  };

  return (
    <section id="reviews">
      {/* comments */}
      <Container className="py-5 my-5">
        <Row className="justify-content-center">
          <Col lg={10} xl={9}>
            <Row>
              {reviews.map((item) => (
                <Col key={item.id} xs={12} md={6} className="mb-5">
                  <div className="d-flex align-items-center gap-4">
                    <Image
                      src={item.image}
                      alt={item.name}
                      roundedCircle
                      width={106}
                      height={106}
                      className="flex-shrink-0 object-fit-cover"
                    />
                    <div>
                      <p className="text-secondary small mb-2">{item.text}</p>
                      <span className="fw-semibold small">- {item.name}</span>
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>

      {/* Newsletter */}
      <div className="newsletter-band py-5">
        <Container>
          <Row className="align-items-center justify-content-center gy-4">
            <Col xs={12} lg={6} className="text-center text-lg-start">
              <h3 className="text-white fw-normal mb-0">
                Don’t sleep on all the latest from doom.
              </h3>
            </Col>

            <Col xs={12} lg={4}>
              <InputGroup size="lg">
                <Form.Control
                  type="email"
                  placeholder="* Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border-0 rounded-0 fs-6"
                />
                <Button
                  onClick={handleSubscribe}
                  variant="light"
                  className="border-0 rounded-0 bg-white"
                  style={{ color: "#46e085" }}
                >
                  <FaRegEnvelope size={24} />
                </Button>
              </InputGroup>

              {sent && (
                <small className="text-white d-block mt-2">
                  Thank you for subscribing!
                </small>
              )}
            </Col>
          </Row>
        </Container>
      </div>
    </section>
  );
};

export default Reviews;