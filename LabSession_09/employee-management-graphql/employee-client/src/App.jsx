import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:4000/graphql";

const GET_EMPLOYEES = `
  query {
    employees { id firstName lastName email }
  }
`;

const ADD_EMPLOYEE = `
  mutation ($firstName: String!, $lastName: String!, $email: String!) {
    addEmployee(firstName: $firstName, lastName: $lastName, email: $email) { id }
  }
`;

const UPDATE_EMPLOYEE = `
  mutation ($id: ID!, $firstName: String!, $lastName: String!, $email: String!) {
    updateEmployee(id: $id, firstName: $firstName, lastName: $lastName, email: $email) { id }
  }
`;

const DELETE_EMPLOYEE = `
  mutation ($id: ID!) {
    deleteEmployee(id: $id) { id }
  }
`;

const graphql = async (query, variables) => {
  const response = await axios.post(API_URL, { query, variables });
  // GraphQL reports failures in the body, usually with HTTP status 200
  if (response.data.errors) throw new Error(response.data.errors[0].message);
  return response.data.data;
};

function App() {
  const [employees, setEmployees] = useState([]);

  const [formData, setFormData] = useState({
    id: "",
    firstName: "",
    lastName: "",
    email: "",
  });

  const [isEditing, setIsEditing] = useState(false);

  const fetchEmployees = async () => {
    try {
      const data = await graphql(GET_EMPLOYEES);
      setEmployees(data.employees);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // CREATE and UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEditing) {
        await graphql(UPDATE_EMPLOYEE, {
          id: formData.id,
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
        });

        alert("Employee updated successfully!");
      } else {
        await graphql(ADD_EMPLOYEE, {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
        });

        alert("Employee added successfully!");
      }

      resetForm();
      fetchEmployees();
    } catch (error) {
      console.error("Error saving employee:", error);
    }
  };

  // Load employee details into the form
  const handleEdit = (employee) => {
    setFormData(employee);
    setIsEditing(true);
  };

  // DELETE employee
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try {
        await graphql(DELETE_EMPLOYEE, { id });

        alert("Employee deleted successfully!");

        fetchEmployees();
      } catch (error) {
        console.error("Error deleting employee:", error);
      }
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      id: "",
      firstName: "",
      lastName: "",
      email: "",
    });

    setIsEditing(false);
  };

  return (
    <div className="container">
      <h1>Employee Management System</h1>

      {/* Employee Form */}
      <form onSubmit={handleSubmit}>
        <h2>{isEditing ? "Update Employee" : "Add Employee"}</h2>

        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <button type="submit">{isEditing ? "Update Employee" : "Add Employee"}</button>

        {isEditing && (
          <button type="button" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      {/* Employee List */}
      <h2>Employee List</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.firstName}</td>
              <td>{employee.lastName}</td>
              <td>{employee.email}</td>

              <td>
                <button onClick={() => handleEdit(employee)}>Edit</button>

                <button onClick={() => handleDelete(employee.id)}>Delete</button>
              </td>
            </tr>
          ))}

          {employees.length === 0 && (
            <tr>
              <td colSpan="5">No employees found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
