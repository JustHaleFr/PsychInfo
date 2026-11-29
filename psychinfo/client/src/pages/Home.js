import { Link } from "react-router-dom";
import { Row, Col } from "react-bootstrap";
import DisorderCard from "../components/DisorderCard";
import disorders from "../data";
function Home() {
  const firstSix = disorders.slice(0, 6);
  return (
    <div>
      <div className="hero">
        <h1>Understanding the mind, simply</h1>
        <p>Read about common disorders and explore a short self-check</p>
        <Link to="/select" className="btn-main">Take a self-check</Link>
      </div>
      <Row className="g-4">
        {firstSix.map((d) => (
          <Col md={4} key={d.id}><DisorderCard d={d} /></Col>
        ))}
      </Row>
      <div className="center">
        <Link to="/disorders" className="btn-main">View all disorders</Link>
      </div>
    </div>
  );
}
export default Home;
