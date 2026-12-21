function Student({ formData }) {
  return (
    <div>
      <h2>Student Details</h2>

      <p>Name: {formData.name}</p>
      <p>Email: {formData.email}</p>
      <p>Course: {formData.course}</p>
    </div>
  );
}

export default Student;
