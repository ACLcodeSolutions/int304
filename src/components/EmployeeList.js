import React from "react";
import { Link } from "react-router-dom";
import "./EmployeeList.css";

function EmployeeList({ employees }) {
  return (
    <div className="employee-list">
      <h1>Employee List</h1>
      {employees.length === 0 ? (
        <p>No employees found. Please add an employee.</p>
      ) : (
        <ul>
          {employees.map((employee, index) => (
            <li key={index}>
              <Link to={`/employees/${index}`}>{employee.name}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default EmployeeList;
