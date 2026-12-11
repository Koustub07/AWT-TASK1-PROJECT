const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

let students = [];

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const roll = document.getElementById("roll").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const department = document.getElementById("department").value;
    const year = document.getElementById("year").value;
    const dob = document.getElementById("dob").value;

    if (!/^[0-9]{10}$/.test(mobile)) {
        alert("Enter a valid 10-digit mobile number");
        return;
    }

    if (new Date(dob + "T00:00:00") > new Date()) {
        alert("Date of Birth cannot be in the future");
        return;
    }

    const student = {
        name,
        roll,
        email,
        mobile,
        department,
        year,
        dob
    };

    students.push(student);

    displayStudents();

    form.reset();

    alert("Student Registered Successfully!");
});

function displayStudents() {
    studentList.innerHTML = "";

    students.forEach(function(student, index) {
        const row = document.createElement("tr");

        [
            student.name,
            student.roll,
            student.email,
            student.department,
            student.year,
            student.dob
        ].forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            students.splice(index, 1);
            displayStudents();
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        studentList.appendChild(row);
    });
}
// Registration validation feature updated.