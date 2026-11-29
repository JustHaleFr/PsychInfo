import { Link, useParams } from "react-router-dom";
import { Row, Col } from "react-bootstrap";
import disorders from "../data";
function DisorderPage() {
  const { id } = useParams();
  const d = disorders.find((x) => x.id === id);
  if (!d) return <h2>Disorder not found</h2>;
  return (
    <Row className="g-5">
      <Col md={8}>
        {d.image ? <img src={d.image} alt={d.name} className="img-box tall" /> : <div className="img-box tall">image</div>}
        <h2>{d.name}</h2>
        <p>{d.overview}</p>
        <h5>Common signs</h5>
        <ul>
          {d.symptoms.map((s, i) => <li key={i}>{s}</li>)}
        </ul>
        <h5>Sources and citations</h5>
        <div className="source-line">
          {d.sources.map((s, i) => <div key={i}>{s}</div>)}
        </div>
      </Col>
      <Col md={4}>
        <div className="box">
          <p>Think you may have this?</p>
          <Link to={"/test/" + d.id} className="btn-main full">Take the check</Link>
          <p className="muted">The result is not a professional diagnosis.</p>
        </div>
      </Col>
    </Row>
  );
}
export default DisorderPage;
