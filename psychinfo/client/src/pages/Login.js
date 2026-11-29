import { Link, useHistory } from "react-router-dom";
import { Form } from "react-bootstrap";
function Login() {
  const history = useHistory();
  function handleSubmit(e) {
    e.preventDefault();
    history.push("/profile");
  }
  return (
    <div className="form-box">
      <h2>Login</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="loginEmail">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" placeholder="name@email.com" required />
        </Form.Group>
        <Form.Group className="mb-4" controlId="loginPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" placeholder="Password" required />
        </Form.Group>
        <button type="submit" className="btn-main full">Login</button>
      </Form>
      <p className="center">No account? <Link to="/register">Register</Link></p>
    </div>
  );
}
export default Login;
