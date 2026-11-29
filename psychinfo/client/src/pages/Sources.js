import { Link } from "react-router-dom";
import disorders from "../data";
function Sources() {
  return (
    <div>
      <h2>Sources</h2>
      {disorders.map((d) => (
        <div key={d.id} className="mb-4">
          <h5><Link to={"/disorder/" + d.id}>{d.name}</Link></h5>
          <div className="source-line">
            {d.sources.map((s, i) => <div key={i}>{s}</div>)}
          </div>
        </div>
      ))}
    </div>
  );
}
export default Sources;
