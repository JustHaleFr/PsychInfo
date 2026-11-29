import { Row, Col } from "react-bootstrap";
import DisorderCard from "../components/DisorderCard";
import disorders from "../data";
function Disorders() {
  return (
    <div>
      <h2>Disorders</h2>
      <Row className="g-4">
        {disorders.map((d) => (
          <Col md={4} key={d.id}><DisorderCard d={d} /></Col>
        ))}
      </Row>
    </div>
  );
}
export default Disorders;
