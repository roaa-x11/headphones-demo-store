import { Row, Col } from "react-bootstrap";
import { features } from "../../data/features";
import featuresImg from "../../assets/images/hero-bg38.jpg";

const Features = () => (
  <section id="features">
    <Row className="g-0">
      <Col
        xs={12}
        lg={6}
        className="features-left d-flex align-items-center justify-content-start justify-content-lg-end py-5 px-3 px-lg-5"
      >
        <div className="features-list w-100">
          {features.map((item) => (
            <div key={item.id} className="feature-item d-flex gap-4 mb-5">
              <span className="feature-number">{item.number}</span>
              <div>
                <h3 className="feature-title">{item.title}</h3>
                <p className="feature-text mb-0">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Col>

      <Col xs={12} lg={6}>
        <img
          src={featuresImg}
          alt="Headphone"
          className="d-block w-100 h-100 object-fit-cover"
        />
      </Col>
    </Row>
  </section>
);

export default Features;