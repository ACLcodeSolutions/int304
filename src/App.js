import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import EmployeeDetail from "./components/EmployeeDetail";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("employees")) || [];
    setEmployees(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  const addEmployee = (employee) => {
    const updated = [...employees, employee];
    setEmployees(updated);
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route
            path="/"
            element={<EmployeeForm onAdd={addEmployee} />}
          />
          <Route
            path="/employees"
            element={<EmployeeList employees={employees} />}
          />
          <Route
            path="/employees/:id"
            element={<EmployeeDetail employees={employees} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
