const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const message = document.getElementById("message");
const exportButton = document.getElementById("exportButton");

let students = [];

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const studentId = document.getElementById("studentId").value.trim();
    const email = document.getElementById("email").value.trim();
    const department = document.getElementById("department").value;

    if (fullName === "" || studentId === "" || email === "" || department === "") {
        showMessage("Please fill in all fields.", "red");
        return;
    }

    // ID format: four digits, slash, and two digits (example: 1234/17).
    const idPattern = /^\d{4}\/\d{2}$/;

    if (!idPattern.test(studentId)) {
        showMessage("Student ID must follow this format: 1234/17.", "red");
        return;
    }

    const duplicate = students.some(function(student) {
        return student.studentId.toLowerCase() === studentId.toLowerCase();
    });

    if (duplicate) {
        showMessage("This student ID is already registered.", "red");
        return;
    }

    const student = {
        fullName: fullName,
        studentId: studentId,
        email: email,
        department: department
    };

    students.push(student);
    displayStudents();

    studentForm.reset();
    showMessage("Student registered successfully.", "green");
});

function displayStudents() {
    studentList.innerHTML = "";

    students.forEach(function(student) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.fullName}</td>
            <td>${student.studentId}</td>
            <td>${student.email}</td>
            <td>${student.department}</td>
        `;

        studentList.appendChild(row);
    });
}

function showMessage(text, color) {
    message.textContent = text;
    message.style.color = color;
}

exportButton.addEventListener("click", function() {
    if (students.length === 0) {
        showMessage("There are no students to export yet.", "red");
        return;
    }

    const headings = ["Full Name", "Student ID", "Email", "Department"];

    const rows = students.map(function(student) {
        return [
            student.fullName,
            student.studentId,
            student.email,
            student.department
        ];
    });

    // Add quotes around each value so commas in names or departments are handled.
    const csvContent = [headings, ...rows]
        .map(function(row) {
            return row.map(function(value) {
                return '"' + String(value).replace(/"/g, '""') + '"';
            }).join(",");
        })
        .join("\n");

    const file = new Blob(["\uFEFF" + csvContent], {
        type: "text/csv;charset=utf-8;"
    });

    const link = document.createElement("a");
    const fileURL = URL.createObjectURL(file);

    link.href = fileURL;
    link.download = "students.csv";
    link.click();

    URL.revokeObjectURL(fileURL);
    showMessage("Student list exported successfully.", "green");
});
