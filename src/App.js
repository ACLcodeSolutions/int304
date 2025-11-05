import React, { useState, useEffect } from "react";
import EmployeeForm from "./components/EmployeeForm";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);

  // 🔹 Load existing data when the app starts
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("employees")) || [];
    setEmployees(saved);
  }, []);

  // 🔹 Save data whenever employees change
  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  // 🔹 Add a new employee
  const addEmployee = (employee) => {
    const updated = [...employees, employee];
    setEmployees(updated);
  };

  return (
    <div className="App">
      <h1>Employee Management System</h1>
      <EmployeeForm onAdd={addEmployee} />
      <div className="employee-list">
        <h2>Saved Employees</h2>
        <ul>
          {employees.map((emp, index) => (
            <li key={index}>
              {emp.name} – {emp.title} ({emp.department})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
