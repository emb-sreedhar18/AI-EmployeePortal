// in-memory array of employees: each has id, name, email, department, salary
const employees = [];  // array to store employee objects with unique id, name, email, department, salary
// function to add a new employee to the array
function addEmployee(name, email, department, salary) {
  const id = Date.now(); // unique id based on timestamp
  employees.push({ id, name, email, department, salary });
}
// function to render the employee table
function renderEmployeeTable() {
  const tbody = document.getElementById("employee-table-body");
  tbody.innerHTML = "";
  employees.forEach(emp => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${emp.name}</td>
      <td>${emp.email}</td>
      <td>${emp.department}</td>
      <td>${emp.salary}</td>
      <td><button onclick="deleteEmployee(${emp.id})">Delete</button></td>
    `;
    tbody.appendChild(tr);
  });
}

// function to delete an employee by id
function deleteEmployee(id) {
  const index = employees.findIndex(emp => emp.id === id);
  if (index !== -1) {
    employees.splice(index, 1);
    renderEmployeeTable();
  }
}
// handle form submission
document.getElementById("employee-form").addEventListener("submit", function(event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const department = document.getElementById("department").value.trim();
  const salary = document.getElementById("salary").value.trim();

  if (name && email && department && salary) {
    addEmployee(name, email, department, salary);
    renderEmployeeTable();
    document.getElementById("employee-form").reset();
    document.getElementById("error-message").style.display = "none";
  } else {
    document.getElementById("error-message").style.display = "block";
  }
});
