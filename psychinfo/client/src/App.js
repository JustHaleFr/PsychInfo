import { Route, Switch, useLocation } from "react-router-dom";
import { Container } from "react-bootstrap";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Disorders from "./pages/Disorders";
import DisorderPage from "./pages/DisorderPage";
import SelectDisorders from "./pages/SelectDisorders";
import Test from "./pages/Test";
import TestResult from "./pages/TestResult";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import TestHistory from "./pages/TestHistory";
import Sources from "./pages/Sources";
import { About, Disclaimer, Terms, Privacy, Contact } from "./pages/InfoPages";
import AdminLayout from "./admin/AdminLayout";
function App() {
  const location = useLocation();
  return (
    <div>
      <Navbar />
      <Container key={location.pathname} className="page">
        <Switch>
          <Route exact path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route exact path="/disorders" component={Disorders} />
          <Route path="/disorder/:id" component={DisorderPage} />
          <Route path="/select" component={SelectDisorders} />
          <Route path="/test/:id" component={Test} />
          <Route path="/result" component={TestResult} />
          <Route path="/login" component={Login} />
          <Route path="/register" component={Register} />
          <Route path="/profile" component={Profile} />
          <Route path="/history" component={TestHistory} />
          <Route path="/sources" component={Sources} />
          <Route path="/disclaimer" component={Disclaimer} />
          <Route path="/contact" component={Contact} />
          <Route path="/terms" component={Terms} />
          <Route path="/privacy" component={Privacy} />
          <Route path="/admin" component={AdminLayout} />
        </Switch>
      </Container>
      <Footer />
    </div>
  );
}
export default App;
