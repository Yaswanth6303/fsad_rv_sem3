import React, { Component } from "react";
import Header from "./components/Header";

function Education() {
  return (
    <section>
      <h2>Education</h2>

      <div>
        <h3>Master of Computer Applications</h3>
        <p>RV College of Engineering, Bengaluru</p>
        <p>2025 - 2027</p>
      </div>

      <div>
        <h3>Bachelor of Computer Applications</h3>
        <p>Chanakya University</p>
        <p>2022 - 2025</p>
      </div>
    </section>
  );
}
<BrowserRouter>
  <div>
    <Link to="/">Home</Link>
    <Link to="/about">About</Link>
    <Link to="/contact">Contact</Link>

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  </div>
</BrowserRouter>;

function Skills() {
  return (
    <section>
      <h2>Technical Skills</h2>

      <ul>
        <li>JavaScript</li>
        <li>React</li>
        <li>Node.js</li>
        <li>Java</li>
        <li>Python</li>
        <li>PostgreSQL</li>
      </ul>
    </section>
  );
}

class Resume extends Component {
  render() {
    return (
      <div>
        <Header />
        <Education />
        <Skills />
      </div>
    );
  }
}

function App() {
  return (
    <div>
      <Resume />
    </div>
  );
}

export default App;
