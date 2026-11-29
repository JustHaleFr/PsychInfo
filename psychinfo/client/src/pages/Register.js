import { Link, useHistory } from "react-router-dom";
import { Form } from "react-bootstrap";
function Register() {
  const history = useHistory();
  function handleSubmit(e) {
    e.preventDefault();
    history.push("/login");
  }
  return (
    <div className="form-box">
      <h2>Register</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="regName">
          <Form.Label>Name</Form.Label>
          <Form.Control type="text" placeholder="Your name" required />
        </Form.Group>
        <Form.Group className="mb-3" controlId="regEmail">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" placeholder="name@email.com" required />
        </Form.Group>
        <Form.Group className="mb-4" controlId="regPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" placeholder="At least 6 characters" required />
        </Form.Group>
        <button type="submit" className="btn-main full">Create account</button>
      </Form>
      <p className="center">Already registered? <Link to="/login">Login</Link></p>
    </div>
  );
}
export default Register;
