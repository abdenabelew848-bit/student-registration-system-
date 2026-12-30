STUDENT REGISTRATION PROJECT

Files:
- index.html: page structure and registration form
- style.css: simple page styling
- script.js: validation, student list, and CSV export

Student ID format:
- Four digits, followed by a slash, followed by two digits.
- Example: 1234/17
- The four digits are the student number and the two digits represent the
  year code supplied by the student.

How to run:
1. Extract the ZIP file.
2. Open the student-registration folder.
3. Double-click index.html, or open the folder in VS Code.
4. You can also use the Live Server extension in VS Code.

How CSV export works:
1. Register one or more students.
2. Click Export CSV.
3. A file named students.csv will be downloaded.
4. Open it with Microsoft Excel or another spreadsheet application.

Note:
Student information is stored in a JavaScript array while the page is open.
Refreshing the page clears the registered students. This project does not use
a database.
