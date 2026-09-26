import { useState } from "react";
import Student from "./components/Student";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div>
      <h1>Student Registration Portal</h1>

      <div>
        <p>Name: </p>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div>
        <p>Email: </p>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div>
        <p>Course: </p>
        <select value={course} onChange={(e) => setCourse(e.target.value)}>
          <option value="">Select Course</option>
          <option value="MCA">MCA</option>
          <option value="BCA">BCA</option>
          <option value="B.Tech">B.Tech</option>
        </select>
      </div>

      <br></br>

      <button onClick={() => setSubmitted(true)}>Submit</button>

      {submitted && <Student name={name} email={email} course={course} />}
    </div>
  );
}

export default App;
