import { Carousel, Row, Col } from "react-bootstrap";
import g1 from "../../assets/images/agency-work-01.jpg";
import g2 from "../../assets/images/agency-work-02.jpg";
import g3 from "../../assets/images/agency-work-03.jpg";
import g4 from "../../assets/images/agency-work-04.jpg";

const slides = [
  [g1, g2, g3],
  [g2, g3, g4],
];

const Gallery = () => (
  <div  className="gallery-section">
    <Carousel controls={false} indicators interval={4000}>
      {slides.map((group, i) => (
        <Carousel.Item key={i}>
          <Row className="g-0">
            {group.map((img, j) => (
              <Col
                key={j}
                xs={12}
                md={4}
                className={j > 0 ? "d-none d-md-block" : ""}
              >
                <img src={img} alt={`Gallery ${j + 1}`} className="gallery-img" />
              </Col>
            ))}
          </Row>
        </Carousel.Item>
      ))}
    </Carousel>
  </div>
);

export default Gallery;