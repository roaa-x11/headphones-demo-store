import { Carousel, Container, Row, Col } from "react-bootstrap";
import { FaChevronRight } from "react-icons/fa";
import agencySlider1 from "../../assets/images/agencySlider1.jpg";
import agencySlider2 from "../../assets/images/agencySlider2.jpg";
import agencySlider3 from "../../assets/images/agencySlider3.jpg";

const slides = [
  {
    id: 1,
    title: ["NEW LEVEL", "OF SOUND", "EXPERIENCE."],
    image: agencySlider1,
    bg: "linear-gradient(135deg, #23b96e, #21c8c8)",
  },
  {
    id: 2,
    title: ["FRESH,", "BEAUTIFUL,", "INNOVATIVE."],
    image: agencySlider2,
    bg: "linear-gradient(135deg, #d4881c, #cc6f6f)",
  },
  {
    id: 3,
    title: ["THE PRODUCT", "OF THE FUTURE"],
    image: agencySlider3,
    bg: "linear-gradient(135deg, #2cb97a, #4aa3b8)",
  },
];

const text =
  "Lorem Ipsum is simply dummy text of printing and industry. Lorem Ipsum the industry's dummy text ever since.";

const Hero = () => (
  <section id="home">
    <Carousel fade controls={false} indicators interval={5000}>
      {slides.map((slide) => (
        <Carousel.Item key={slide.id}>
          <div className="hero-slide" style={{ background: slide.bg }}>
            <Container className="h-100">
              <Row className="align-items-center h-100">
                <Col lg={6} className="text-white">
                  <h1 className="hero-title">
                    {slide.title.map((line) => (
                      <span key={line} className="d-block">
                        {line}
                      </span>
                    ))}
                  </h1>
                  <p className="hero-text">{text}</p>

                  <div className="d-flex flex-wrap gap-3 mt-4">
                    <a href="#product" className="btn-hero btn-hero-white">
                      PURCHASE NOW <FaChevronRight size={10} />
                    </a>
                    <a href="#about" className="btn-hero btn-hero-outline">
                      READ MORE <FaChevronRight size={10} />
                    </a>
                  </div>
                </Col>

                <Col lg={6} className="d-none d-lg-flex justify-content-center">
                  <img src={slide.image} alt="Headphone" className="hero-img" />
                </Col>
              </Row>
            </Container>
          </div>
        </Carousel.Item>
      ))}
    </Carousel>
  </section>
);

export default Hero;