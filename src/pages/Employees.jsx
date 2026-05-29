import { useEffect, useState } from "react";
import { formatSalary, formatDistance, formatDate } from "../utils/formatters";

function Employees({ media }) {
  const [employees, setEmployees] = useState([
    {
      id: Date.now(),
      name: "Rahul Kumar",
      salary: 45000,
      gender: "Male",
      distance: 500,
      updatedTime: new Date().toISOString(),
    },
  ]);

  const [errors, setErrors] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {
      setEmployees((prev) =>
        prev.map((emp) => ({
          ...emp,
          distance: Number(emp.distance) + 80,
          updatedTime: new Date().toISOString(),
        }))
      );
    }, 120000);

    return () => clearInterval(timer);
  }, []);

  const validateEmployee = (emp) => {
    const nameRegex = /^[A-Za-z ]+$/;
    const newErrors = {};

    if (!emp.name.trim()) {
      newErrors.name = "Name required";
    } else if (emp.name.trim().length < 3) {
      newErrors.name = "Minimum 3 characters";
    } else if (!nameRegex.test(emp.name)) {
      newErrors.name = "Only alphabets allowed";
    }

    if (!emp.salary || Number(emp.salary) <= 0) {
      newErrors.salary = "Salary must be positive";
    }

    if (!emp.gender) {
      newErrors.gender = "Gender required";
    }

    if (emp.distance === "" || Number(emp.distance) < 0) {
      newErrors.distance = "Valid distance required";
    }

    return newErrors;
  };

  const addEmployee = () => {
    const newEmp = {
      id: Date.now(),
      name: "",
      salary: "",
      gender: "",
      distance: 0,
      updatedTime: new Date().toISOString(),
    };

    setEmployees([...employees, newEmp]);
  };

  const updateEmployee = (id, field, value) => {
    setEmployees(
      employees.map((emp) =>
        emp.id === id
          ? {
              ...emp,
              [field]: value,
              updatedTime: new Date().toISOString(),
            }
          : emp
      )
    );
  };

  const saveEmployee = (emp) => {
    const validationErrors = validateEmployee(emp);

    if (Object.keys(validationErrors).length > 0) {
      setErrors({ ...errors, [emp.id]: validationErrors });
    } else {
      setErrors({ ...errors, [emp.id]: {} });
      alert("Employee saved successfully");
    }
  };

  const deleteEmployee = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee record?"
    );

    if (confirmDelete) {
      setEmployees(employees.filter((emp) => emp.id !== id));
    }
  };

  const copyEmployee = (emp) => {
    const confirmCopy = window.confirm(
      "Are you sure you want to copy this employee record?"
    );

    if (confirmCopy) {
      const copiedEmployee = {
        ...emp,
        id: Date.now(),
        name: emp.name + " Copy",
        updatedTime: new Date().toISOString(),
      };

      setEmployees([...employees, copiedEmployee]);
    }
  };

  return (
    <div
      className={media ? "employees-section transparent-table" : "employees-section"}
      style={media ? { backgroundImage: `url(${media})` } : {}}
    >
      <div className="section-header">
        <h2>Employee Management</h2>
        <button onClick={addEmployee}>Add Employee</button>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Salary</th>
              <th>Gender</th>
              <th>Distance Covered</th>
              <th>Updated Time</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>
                  <input
                    value={emp.name}
                    onChange={(e) =>
                      updateEmployee(emp.id, "name", e.target.value)
                    }
                  />
                  {errors[emp.id]?.name && (
                    <p className="error">{errors[emp.id].name}</p>
                  )}
                </td>

                <td>
                  <input
                    type="number"
                    value={emp.salary}
                    onChange={(e) =>
                      updateEmployee(emp.id, "salary", e.target.value)
                    }
                  />
                  <span
                    className={
                      Number(emp.salary) > 50000 ? "salary-red" : "salary-normal"
                    }
                  >
                    {emp.salary ? formatSalary(emp.salary) : ""}
                  </span>
                  {errors[emp.id]?.salary && (
                    <p className="error">{errors[emp.id].salary}</p>
                  )}
                </td>

                <td>
                  <select
                    value={emp.gender}
                    onChange={(e) =>
                      updateEmployee(emp.id, "gender", e.target.value)
                    }
                  >
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors[emp.id]?.gender && (
                    <p className="error">{errors[emp.id].gender}</p>
                  )}
                </td>

                <td>
                  <input
                    type="number"
                    value={emp.distance}
                    onChange={(e) =>
                      updateEmployee(emp.id, "distance", e.target.value)
                    }
                  />
                  <span
                    className={Number(emp.distance) > 2000 ? "blink" : ""}
                  >
                    {formatDistance(Number(emp.distance))}
                  </span>
                  {errors[emp.id]?.distance && (
                    <p className="error">{errors[emp.id].distance}</p>
                  )}
                </td>

                <td>{formatDate(emp.updatedTime)}</td>

                <td className="actions">
                  <button onClick={() => saveEmployee(emp)}>Edit/Save</button>
                  <button onClick={() => deleteEmployee(emp.id)}>Delete</button>
                  <button onClick={() => copyEmployee(emp)}>Copy</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Employees;