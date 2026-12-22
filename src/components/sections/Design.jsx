import { Container, Row, Col } from "react-bootstrap";
import designBg from "../../assets/images/fitness-about-bg.jpg";
import banner2 from "../../assets/images/banner-2.png";
import heroBg from "../../assets/images/hero-bg40.jpg";
import heroText from "../../assets/images/hero-text.png";

const DesignText = () => (
  <>
    <h2 className="fs-2 fw-normal lh-sm mb-3">
      Designed for Sound. Tuned for Emotion.
    </h2>

    <p className="fs-5 mb-3">
      The award-winning sound and design you’ve come to love from doom.
    </p>

    <p className="small mb-0">
      This headphone delivers premium playback with fine-tuned acoustics that
      maximize clarity, breadth, and balance. The comfort-cushion ear cups
      buffer outside noise for immersive sound so you can experience music the
      way it was meant to be heard.
    </p>
  </>
);

const Design = () => (
  <section id="design">
   
    <div className="position-relative d-none d-lg-block">
      <img src={designBg} alt="Headphones" className="w-100 d-block" />

      <Container fluid className="position-absolute top-0 start-0 h-100 p-0">
        <Row className="g-0 h-100">
          <Col lg={2}></Col>
          <Col
            lg={4}
            className="design-box d-flex flex-column justify-content-center text-white px-5"
          >
            <DesignText />
          </Col>
        </Row>
      </Container>
    </div>

   
    <div className="d-lg-none">
      <img src={designBg} alt="Headphones" className="w-100 d-block" />
      <div className="design-box text-white p-4">
        <DesignText />
      </div>
    </div>

    {/* 2. Award Winning Sound */}
    <Container className="text-center py-5">
      <img src={banner2} alt="Award winning sound" className="img-fluid" />
    </Container>

 
    <div className="position-relative">
      <img src={heroBg} alt="Doom Solo Wireless" className="w-100 d-block" />

      <Container
        fluid
        className="position-absolute top-0 start-0 h-100 d-flex align-items-center"
      >
        <Row className="w-100 g-0">
          <Col xs={3} lg={2}></Col>
          <Col xs={6} lg={4}>
            <img src={heroText} alt="Doom Solo Wireless" className="img-fluid" />
          </Col>
        </Row>
      </Container>
    </div>
  </section>
);

export default Design;