import { Form } from "react-bootstrap";
export function About() {
  return (
    <div>
      <h2>About PyschInfo</h2>
      <p>PyschInfo is a student project that explains common psychological disorders in plain language, with sources on every page.</p>
      <h5>How it works</h5>
      <p>Read about a disorder, or select the ones you think may apply to you. You get a short check based on common behaviour patterns, and a tag is added to your profile marked as not professional.</p>
    </div>
  );
}
export function Disclaimer() {
  return (
    <div>
      <h2>Disclaimer</h2>
      <p>PyschInfo gives general information only. It is not medical advice and it cannot diagnose anything. The self-check is short and not complete, so only a qualified professional can diagnose a condition.</p>
      <p>If you feel unsafe or in crisis, contact your local emergency services or someone you trust right away.</p>
    </div>
  );
}
export function Terms() {
  return (
    <div>
      <h2>Terms of Service</h2>
      <p>By using PyschInfo you agree to these terms.</p>
      <h5>Educational use</h5>
      <p>The site gives general information about psychological disorders. It does not give medical advice, diagnosis or treatment.</p>
      <h5>Self-check</h5>
      <p>The self-check is a short set of questions based on common behaviour patterns. Results and profile tags are not a professional diagnosis.</p>
      <h5>Your account</h5>
      <p>Give correct details when you register and keep your password private.</p>
      <h5>Acceptable use</h5>
      <p>Do not spam the site, try to break it, or use it to harm others. Requests are rate limited, and accounts that abuse the site may be blocked.</p>
      <h5>Changes</h5>
      <p>We may update these terms or the site content at any time.</p>
    </div>
  );
}
export function Privacy() {
  return (
    <div>
      <h2>Privacy Policy</h2>
      <h5>What we store</h5>
      <p>Your name, email and password, the disorders you view or select, your test results and your profile tags.</p>
      <h5>How we use it</h5>
      <p>To show your profile and test history and to keep the site working. We do not sell or share your data.</p>
      <h5>Passwords</h5>
      <p>Passwords are stored hashed, never as plain text.</p>
      <h5>Your data</h5>
      <p>You can ask for your account to be deleted from the Contact page.</p>
    </div>
  );
}
export function Contact() {
  return (
    <div className="form-box">
      <h2>Contact</h2>
      <Form onSubmit={(e) => e.preventDefault()}>
        <Form.Group className="mb-3" controlId="contactName">
          <Form.Label>Name</Form.Label>
          <Form.Control type="text" placeholder="Your name" />
        </Form.Group>
        <Form.Group className="mb-3" controlId="contactEmail">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" placeholder="name@email.com" />
        </Form.Group>
        <Form.Group className="mb-4" controlId="contactMessage">
          <Form.Label>Message</Form.Label>
          <Form.Control as="textarea" rows={4} placeholder="Write your message" />
        </Form.Group>
        <button type="submit" className="btn-main full">Send</button>
      </Form>
    </div>
  );
}
