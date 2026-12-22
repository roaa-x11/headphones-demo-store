import { Container, Row, Col } from "react-bootstrap";
import color1 from "../../assets/images/application-screenshot-img-01.png";
import color2 from "../../assets/images/application-screenshot-img-02.png";
import color3 from "../../assets/images/application-screenshot-img-03.png";
import color4 from "../../assets/images/application-screenshot-img-04.png";

const colors = [
  { id: 1, name: "Nougat Beige", image: color1 },
  { id: 2, name: "Powder Pink", image: color2 },
  { id: 3, name: "Snow Blue", image: color3 },
  { id: 4, name: "Silver", image: color4 },
];

const Colors = () => (
  <section id="colors" className="colors-section py-5">
    <Container>
      <Row className="justify-content-center text-center mb-5">
        <Col xs={12} lg={8}>
          <h2 className="colors-title">The new vibrant colors</h2>
          <p className="colors-text">
            The new fall/winter colors are a bit frozen over, with pale and
            bleached-out shades that match up with cooler days ahead. Snow
            Blue, Powder Pink, and Nougat Beige might be nippy to look at, but
            they’re as friendly to wear as your favorite sweater.
          </p>
        </Col>
      </Row>

      <Row className="justify-content-center">
        {colors.map((item) => (
          <Col key={item.id} xs={6} md={3} className="text-center mb-4">
            <img
              src={item.image}
              alt={item.name}
              className="img-fluid colors-img"
            />
          </Col>
        ))}
      </Row>
    </Container>
  </section>
);

export default Colors;