function Student({ name, email, course }) {
  return (
    <div>
      <h2>Student Details</h2>

      <p>Name: {name}</p>
      <p>Email: {email}</p>
      <p>Course: {course}</p>
    </div>
  );
}

export default Student;
