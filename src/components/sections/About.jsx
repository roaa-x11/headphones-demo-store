import { Container, Row, Col } from "react-bootstrap";
import { FaArrowRight } from "react-icons/fa";
import Gallery from "./Gallery";
import aboutImg from "../../assets/images/about.png";
import flexImg from "../../assets/images/content50.png";

const About = () => (
  <section id="about">
 
    <div className="about-block">
      <Container>
        <Row className="align-items-center">
          <Col lg={6} className="mb-5 mb-lg-0">
            <h2 className="about-title">
              The best product on the market, just for you.
            </h2>

            <p className="about-lead">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. It has survived not only five centuries.
            </p>

            <p className="about-text">
              Lorem Ipsum has been the industry's standard dummy text ever
              since the when an unknown printer took a galley of type scrambled
              it to make a type specimen book. Lorem Ipsum has been the
              industry's standard dummy text ever since the when an unknown
              printer took a galley of type scrambled.
            </p>

            <a href="#flexibility" className="btn-continue">
              CONTINUE READING <FaArrowRight />
            </a>
          </Col>

          <Col lg={6} className="text-center">
            <img src={aboutImg} alt="Headphone" className="about-img" />
          </Col>
        </Row>
      </Container>
    </div>

 
    <Gallery />

   
    <div id="flexibility" className="about-block">
      <Container>
        <Row className="align-items-center">
          <Col lg={6} className="text-center mb-5 mb-lg-0">
            <img src={flexImg} alt="Headphone" className="about-img" />
          </Col>

          <Col lg={6}>
            <h2 className="about-title">
              Flexibility and design possibilities at their best.
            </h2>

            <p className="about-lead">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. It has survived not only five centuries.
            </p>

            <p className="about-text">
              Lorem Ipsum has been the industry's standard dummy text ever
              since the when an unknown printer took a galley of type scrambled
              it to make a type specimen book. Lorem Ipsum has been the
              industry's standard dummy text ever since the when an unknown
              printer took a galley of type scrambled.
            </p>

            <a href="#features" className="btn-continue">
              CONTINUE READING <FaArrowRight />
            </a>
          </Col>
        </Row>
      </Container>
    </div>
  </section>
);

export default About;