import React from "react";
import {
  BrowserRouter as Router,
  Redirect,
  Route,
  Switch,
} from "react-router-dom";
import Footer from "./components/footer";
import Header from "./components/header";
import HostelPortalView from "./screens/hostelPortalView";
import StudentIntakeView from "./screens/studentIntakeView";

const App = () => (
  <Router>
    <Header />
    <Switch>
      <Route exact path="/" component={HostelPortalView} />
      <Route exact path="/hostel-registration" component={StudentIntakeView} />
      <Route
        exact
        path="/student-form"
        render={() => <Redirect to="/hostel-registration" />}
      />
      <Route path="/hostel/:section" component={HostelPortalView} />
      <Redirect to="/" />
    </Switch>
    <Footer />
  </Router>
);

export default App;
