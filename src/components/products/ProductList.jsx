import { Row, Col } from "react-bootstrap";
import ProductCard from "./ProductCard";

const ProductList = ({ products }) => (
  <Row>
    {products.map((product) => (
      <Col key={product.id} xs={12} md={6} lg={3} className="mb-4">
        <ProductCard product={product} />
      </Col>
    ))}
  </Row>
);

export default ProductList;