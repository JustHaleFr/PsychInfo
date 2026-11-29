import { Link } from "react-router-dom";
import { Row, Col } from "react-bootstrap";
function TestResult() {
  return (
    <Row className="justify-content-center">
      <Col md={7}>
        <div className="box">
          <h2>Your result</h2>
          <div className="big">Mild</div>
          <p>This shows how often you noticed these signs. It is not a professional diagnosis.</p>
          <span className="tag">Depression - not professional</span>
          <div className="mt-3">
            <Link to="/profile" className="btn-main">Add tag to profile</Link>
            <Link to="/disorders" className="btn-outline">Back to disorders</Link>
          </div>
          <p className="muted mt-4">If you feel unsafe or in crisis, contact local emergency services or someone you trust right away.</p>
        </div>
      </Col>
    </Row>
  );
}
export default TestResult;
