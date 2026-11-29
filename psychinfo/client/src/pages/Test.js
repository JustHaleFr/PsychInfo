import { useParams, useHistory } from "react-router-dom";
import { Form } from "react-bootstrap";
import disorders from "../data";
function Test() {
  const { id } = useParams();
  const history = useHistory();
  const d = disorders.find((x) => x.id === id);
  if (!d) return <h2>Disorder not found</h2>;
  function handleSubmit(e) {
    e.preventDefault();
    history.push("/result");
  }
  return (
    <div>
      <h2>{d.name} check</h2>
      <p className="muted">Answer based on the last few weeks.</p>
      <form onSubmit={handleSubmit}>
        {d.symptoms.map((s, i) => (
          <div className="question" key={i}>
            <p>{"How often do you notice this: " + s + "?"}</p>
            {["Never", "Sometimes", "Often"].map((o) => (
              <Form.Check inline type="radio" key={o} label={o} name={"q" + i} id={"q" + i + o} required />
            ))}
          </div>
        ))}
        <button type="submit" className="btn-main">See result</button>
      </form>
    </div>
  );
}
export default Test;
