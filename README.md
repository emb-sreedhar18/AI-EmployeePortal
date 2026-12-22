# Employee Portal

A single-page, client-side app for adding and deleting employee records. It runs in the browser with no backend, and data is kept in memory, so it resets on page reload.

## Files

### index.html
The page markup.
- Links `styles.css` in `<head>` and loads `script.js` at the end of `<body>`.
- Header with the title "Employee Portal" and a subtitle.
- A `<main>` section containing the entry form (`#employee-form`) with text inputs for name and email, a department dropdown (HR, Finance, Engineering, Marketing), a number input for salary, and an "Add Employee" submit button.
- A hidden `.error-message` span (`#error-message`) that shows "Please fill all fields correctly." when validation fails.
- An employee table (`#employeeTable`) with columns: Name, Email, Department, Salary, Actions. Rows are rendered into `<tbody id="employee-table-body">`.

### script.js
The application logic.
- `employees`: in-memory array of employee objects (`id`, `name`, `email`, `department`, `salary`).
- `addEmployee(...)`: creates an employee with `id = Date.now()` and adds it to the array.
- `renderEmployeeTable()`: rebuilds the rows in `#employee-table-body` from the `employees` array. Each row has a **Delete** button.
- `deleteEmployee(id)`: removes the employee with the matching id and calls `renderEmployeeTable()`.
- Form submit handler: prevents default submission, trims the inputs, and adds the employee only if all four fields are filled. Otherwise it shows the error message. On success it calls `renderEmployeeTable()`, resets the form, and hides the error.

### styles.css
Styling for the page.
- `body`: system font stack, no margin, padding.
- `.card`: centered white card, max width 900px, with border, rounded corners, and shadow. Defined but not currently applied in `index.html`.
- `table`: full width, collapsed borders.
- `tbody tr:nth-child(even)`: striped rows.
- `tbody tr:hover`: row highlight on hover.
- `.error-message`: small red text, hidden by default.

### Login.jsx
A React login component, `Login`, with **Username** and **Password** inputs.
- Uses controlled inputs. Submitting with an empty username or password shows "Please enter both username and password."
- On valid submit it calls the `onLogin({ user, password })` prop. The username is trimmed.
- Written as a classic script with no imports or exports. It relies on the global `React` object, so it must be loaded through Babel in the browser.
- Has no styles of its own. `.login-form` is not defined in `styles.css`.

### login.html
A demo page for `Login.jsx`.
- Loads React 18, ReactDOM 18, and `@babel/standalone` from unpkg, so an internet connection is required.
- Loads `Login.jsx` with `type="text/babel"` and renders `<Login>` into `#root`. The `onLogin` handler shows an alert with the username.
- Independent of `index.html`.

### README.md
This file.

## Usage

Open `index.html` in a browser. Fill in all fields and click **Add Employee**. Use **Delete** on a row to remove that employee.

To try the login component, open `login.html` in a browser. Enter a username and password and click **Login**.