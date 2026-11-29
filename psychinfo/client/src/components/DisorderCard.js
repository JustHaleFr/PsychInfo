import { Link } from "react-router-dom";
function DisorderCard({ d }) {
  return (
    <div className="dcard">
      {d.image ? <img src={d.image} alt={d.name} /> : <div className="img-box">image</div>}
      <div className="dcard-text">
        <h5>{d.name}</h5>
        <p>{d.summary}</p>
        <Link to={"/disorder/" + d.id} className="btn-main small">Read more</Link>
      </div>
    </div>
  );
}
export default DisorderCard;
