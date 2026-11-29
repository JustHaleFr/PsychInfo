import { NavLink, Route, Switch } from "react-router-dom";
import { Row, Col } from "react-bootstrap";
import { Dashboard, ManageDisorders, AddDisorder, EditDisorder, EditHome, EditAbout, Questions, Users, ActivityLog, AdminSources } from "./AdminPages";
function AdminLayout() {
  return (
    <Row className="g-4">
      <Col md={3}>
        <div className="side">
          <NavLink exact to="/admin" activeClassName="active">Dashboard</NavLink>
          <NavLink to="/admin/disorders" activeClassName="active">Manage Disorders</NavLink>
          <NavLink to="/admin/home" activeClassName="active">Edit Home</NavLink>
          <NavLink to="/admin/about" activeClassName="active">Edit About</NavLink>
          <NavLink to="/admin/questions" activeClassName="active">Questions</NavLink>
          <NavLink to="/admin/users" activeClassName="active">Users</NavLink>
          <NavLink to="/admin/activity" activeClassName="active">Activity Log</NavLink>
          <NavLink to="/admin/sources" activeClassName="active">Sources</NavLink>
        </div>
      </Col>
      <Col md={9}>
        <Switch>
          <Route exact path="/admin" component={Dashboard} />
          <Route exact path="/admin/disorders" component={ManageDisorders} />
          <Route path="/admin/disorders/add" component={AddDisorder} />
          <Route path="/admin/disorders/edit/:id" component={EditDisorder} />
          <Route path="/admin/home" component={EditHome} />
          <Route path="/admin/about" component={EditAbout} />
          <Route path="/admin/questions" component={Questions} />
          <Route path="/admin/users" component={Users} />
          <Route path="/admin/activity" component={ActivityLog} />
          <Route path="/admin/sources" component={AdminSources} />
        </Switch>
      </Col>
    </Row>
  );
}
export default AdminLayout;
