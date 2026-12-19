import { Component } from "react";
import { BrowserRouter, Link, Routes, Route } from "react-router-dom";

import Header from "./components/Header";

function Home() {
  return (
    <div>
      <h1>Home Page</h1>
      <Resume />
    </div>
  );
}

function About() {
  return <h1>About Page</h1>;
}

function Contact() {
  return <h1>Contact Page</h1>;
}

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
    <BrowserRouter>
      <div>
        <nav>
          <Link to="/">Home</Link> <Link to="/about">About</Link>{" "}
          <Link to="/contact">Contact</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
