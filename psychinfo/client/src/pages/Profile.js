import { Link } from "react-router-dom";
import { Row, Col } from "react-bootstrap";
function Profile() {
  return (
    <Row className="g-4">
      <Col md={4}>
        <div className="box">
          <h5 style={{ marginTop: 0 }}>User name</h5>
          <p className="muted">name@email.com</p>
          <Link to="/history" className="btn-main small">Test history</Link>
        </div>
      </Col>
      <Col md={8}>
        <h2>My tags</h2>
        <span className="tag">Anxiety - not professional</span>
        <span className="tag">OCD - not professional</span>
        <p className="muted mt-3">Tags come from self-checks. They are not a diagnosis.</p>
        <h5>Recent activity</h5>
        <ul>
          <li>Viewed Depression</li>
          <li>Took the OCD check</li>
          <li>Took the Anxiety check</li>
        </ul>
      </Col>
    </Row>
  );
}
export default Profile;
