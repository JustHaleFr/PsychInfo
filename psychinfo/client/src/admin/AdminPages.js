import { Link, useParams, useHistory } from "react-router-dom";
import { Row, Col, Form } from "react-bootstrap";
import disorders from "../data";
export function Dashboard() {
  return (
    <div>
      <h2>Dashboard</h2>
      <Row className="g-4">
        <Col md={4}><div className="stat"><div className="big">15</div>Disorders</div></Col>
        <Col md={4}><div className="stat"><div className="big">24</div>Users</div></Col>
        <Col md={4}><div className="stat"><div className="big">61</div>Tests taken</div></Col>
      </Row>
    </div>
  );
}
export function ManageDisorders() {
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Manage Disorders</h2>
        <Link to="/admin/disorders/add" className="btn-main small">Add Disorder</Link>
      </div>
      <div className="table-wrap">
        <table className="plain">
          <thead>
            <tr><th>Name</th><th>Summary</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {disorders.map((d) => (
              <tr key={d.id}>
                <td>{d.name}</td>
                <td className="muted">{d.summary}</td>
                <td><Link to={"/admin/disorders/edit/" + d.id}>Edit</Link> / Delete</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
function DisorderForm({ title, d }) {
  const history = useHistory();
  function handleSubmit(e) {
    e.preventDefault();
    history.push("/admin/disorders");
  }
  return (
    <div>
      <h2>{title}</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="dName">
          <Form.Label>Name</Form.Label>
          <Form.Control type="text" defaultValue={d ? d.name : ""} required />
        </Form.Group>
        <Form.Group className="mb-3" controlId="dSummary">
          <Form.Label>Summary</Form.Label>
          <Form.Control type="text" defaultValue={d ? d.summary : ""} required />
        </Form.Group>
        <Form.Group className="mb-3" controlId="dImage">
          <Form.Label>Image link</Form.Label>
          <Form.Control type="text" placeholder="https://" defaultValue={d ? d.image : ""} />
        </Form.Group>
        <Form.Group className="mb-3" controlId="dOverview">
          <Form.Label>Overview</Form.Label>
          <Form.Control as="textarea" rows={3} defaultValue={d ? d.overview : ""} />
        </Form.Group>
        <Form.Group className="mb-3" controlId="dSymptoms">
          <Form.Label>Common signs (one per line)</Form.Label>
          <Form.Control as="textarea" rows={4} defaultValue={d ? d.symptoms.join("\n") : ""} />
        </Form.Group>
        <Form.Group className="mb-4" controlId="dSources">
          <Form.Label>Sources (one per line)</Form.Label>
          <Form.Control as="textarea" rows={3} defaultValue={d ? d.sources.join("\n") : ""} />
        </Form.Group>
        <button type="submit" className="btn-main">Save</button>
      </Form>
    </div>
  );
}
export function AddDisorder() {
  return <DisorderForm title="Add Disorder" d={null} />;
}
export function EditDisorder() {
  const { id } = useParams();
  const d = disorders.find((x) => x.id === id);
  return <DisorderForm title="Edit Disorder" d={d} />;
}
function PageForm({ title, defaultTitle, defaultText }) {
  return (
    <div>
      <h2>{title}</h2>
      <Form onSubmit={(e) => e.preventDefault()}>
        <Form.Group className="mb-3" controlId="pTitle">
          <Form.Label>Title</Form.Label>
          <Form.Control type="text" defaultValue={defaultTitle} />
        </Form.Group>
        <Form.Group className="mb-4" controlId="pText">
          <Form.Label>Text</Form.Label>
          <Form.Control as="textarea" rows={5} defaultValue={defaultText} />
        </Form.Group>
        <button type="submit" className="btn-main">Save</button>
      </Form>
    </div>
  );
}
export function EditHome() {
  return <PageForm title="Edit Home" defaultTitle="Understanding the mind, simply" defaultText="Read about common disorders and explore a short self-check" />;
}
export function EditAbout() {
  return <PageForm title="Edit About" defaultTitle="About PyschInfo" defaultText="PyschInfo is a student project that explains common psychological disorders in plain language, with sources on every page." />;
}
export function Questions() {
  const first = disorders[0];
  return (
    <div>
      <h2>Questions</h2>
      <Form.Select className="form-control mb-4" defaultValue={first.id}>
        {disorders.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
      </Form.Select>
      <div className="table-wrap mb-4">
        <table className="plain">
          <tbody>
            {first.symptoms.map((s, i) => (
              <tr key={i}><td>{"How often do you notice this: " + s + "?"}</td><td>Delete</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <Form onSubmit={(e) => e.preventDefault()}>
        <Form.Control type="text" placeholder="Write a new question" className="mb-3" />
        <button type="submit" className="btn-main">Add question</button>
      </Form>
    </div>
  );
}
export function Users() {
  return (
    <div>
      <h2>Users</h2>
      <div className="table-wrap">
        <table className="plain">
          <thead>
            <tr><th>Name</th><th>Email</th><th>Role</th></tr>
          </thead>
          <tbody>
            <tr><td>Admin</td><td>admin@psychinfo.com</td><td>admin</td></tr>
            <tr><td>Sara</td><td>sara@email.com</td><td>user</td></tr>
            <tr><td>Omar</td><td>omar@email.com</td><td>user</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
export function ActivityLog() {
  return (
    <div>
      <h2>Activity Log</h2>
      <div className="table-wrap">
        <table className="plain">
          <thead>
            <tr><th>User</th><th>Action</th><th>Disorder</th><th>Date</th></tr>
          </thead>
          <tbody>
            <tr><td>Sara</td><td>viewed</td><td>Depression</td><td>20 Nov</td></tr>
            <tr><td>Sara</td><td>took test</td><td>Anxiety</td><td>20 Nov</td></tr>
            <tr><td>Omar</td><td>selected</td><td>OCD</td><td>21 Nov</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
export function AdminSources() {
  return (
    <div>
      <h2>Sources</h2>
      <div className="table-wrap">
        <table className="plain">
          <thead>
            <tr><th>Disorder</th><th>Sources</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {disorders.map((d) => (
              <tr key={d.id}>
                <td>{d.name}</td>
                <td className="muted">{d.sources.length}</td>
                <td><Link to={"/admin/disorders/edit/" + d.id}>Edit</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
