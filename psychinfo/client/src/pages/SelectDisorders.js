import { useState } from "react";
import { useHistory } from "react-router-dom";
import { Row, Col, Form } from "react-bootstrap";
import disorders from "../data";
function SelectDisorders() {
  const [selected, setSelected] = useState([]);
  const history = useHistory();
  function toggle(id) {
    if (selected.includes(id)) {
      setSelected(selected.filter((x) => x !== id));
    } else {
      setSelected([...selected, id]);
    }
  }
  function start() {
    if (selected.length > 0) history.push("/test/" + selected[0]);
  }
  return (
    <div>
      <h2>Select disorders</h2>
      <p className="muted">Choose the ones you think may apply to you. You will get a short check for each.</p>
      <Row className="g-3 mb-4">
        {disorders.map((d) => (
          <Col md={4} key={d.id}>
            <Form.Check type="checkbox" id={d.id} label={d.name} checked={selected.includes(d.id)} onChange={() => toggle(d.id)} />
          </Col>
        ))}
      </Row>
      <button className="btn-main" onClick={start}>Start the check</button>
    </div>
  );
}
export default SelectDisorders;
