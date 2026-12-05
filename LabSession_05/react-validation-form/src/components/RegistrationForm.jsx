import { Component } from "react";

class RegistrationForm extends Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "",
      email: "",
      password: "",
      errors: {},
      success: "",
    };
  }

  handleChange = (e) => {
    const { name, value } = e.target;

    this.setState({
      [name]: value,
      success: "",
    });
  };

  validate = () => {
    const { name, email, password } = this.state;
    let errors = {};

    const nameRegex = /^[A-Za-z ]{3,30}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/;

    if (!name.trim()) {
      errors.name = "Name is required";
    } else if (!nameRegex.test(name.trim())) {
      errors.name = "Name must contain 3-30 letters";
    }

    if (!email.trim()) {
      errors.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      errors.email = "Enter a valid email address";
    }

    if (!password) {
      errors.password = "Password is required";
    } else if (!passwordRegex.test(password)) {
      errors.password =
        "Password must have 8 characters, uppercase, lowercase and a number";
    }

    this.setState({ errors });

    return Object.keys(errors).length === 0;
  };

  handleSubmit = (e) => {
    e.preventDefault();

    if (this.validate()) {
      this.setState({
        success: "Registration successful!",
        name: "",
        email: "",
        password: "",
      });
    }
  };

  render() {
    const { name, email, password, errors, success } = this.state;

    return (
      <div className="container">
        <h2>Registration Form</h2>

        <form onSubmit={this.handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              value={name}
              onChange={this.handleChange}
            />
            <span className="error">{errors.name}</span>
          </div>

          <br />

          <div className="form-group">
            <input
              type="text"
              name="email"
              placeholder="Enter Email"
              value={email}
              onChange={this.handleChange}
            />
            <span className="error">{errors.email}</span>
          </div>

          <br />

          <div className="form-group">
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={password}
              onChange={this.handleChange}
            />
            <span className="error">{errors.password}</span>
          </div>

          <br />

          <button type="submit">Register</button>

          {success && <p className="success">{success}</p>}
        </form>
      </div>
    );
  }
}

export default RegistrationForm;
