const tableBody = document.getElementById("employee-table-body");

async function loadEmployees() {
    try {
        const response = await fetch("http://13.60.188.58:5000/api/employees");
        const employees = await response.json();

        tableBody.innerHTML = "";

        employees.forEach((employee) => {
            const row = `
                <tr>
                    <td>${employee.id}</td>
                    <td>${employee.name}</td>
                    <td>${employee.email}</td>
                    <td>${employee.department}</td>
                </tr>
            `;

            tableBody.innerHTML += row;
        });

    } catch (error) {
        console.error("Error loading employees:", error);
    }
}

loadEmployees();