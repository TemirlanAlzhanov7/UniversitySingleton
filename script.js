
// SINGLETON PATTERN

class University {
    constructor() {
        if (University.instance) {
            return University.instance;
        }

        this.settings = JSON.parse(
            localStorage.getItem("universitySettings")
        ) || {
            universityName: "IITU",
            academicYear: "2026-2027",
            faculty: "Artificial Intelligence, Cybersecurity and Telecommunications",
            semester: 1
        };

        University.instance = this;
    }

    static getInstance() {
        if (!University.instance) {
            University.instance = new University();
        }

        return University.instance;
    }

    saveSettings() {
        localStorage.setItem(
            "universitySettings",
            JSON.stringify(this.settings)
        );
    }

    updateSettings(newSettings) {
        this.settings = {
            ...this.settings,
            ...newSettings
        };

        this.saveSettings();
    }
}

const university = University.getInstance();


// INITIAL DATA

const defaultStudents = [
    {
        id: "39913",
        name: "Temirlan Alzhanov",
        studentNumber: "39913",
        email: "temirlan.alzhanov@gmail.com"
    },
    {
        id: "39911",
        name: "Kudaicul Nurbol",
        studentNumber: "39911",
        email: "kudaicul.nurbol@gmail.com"
    }
];

const defaultGrades = [
    {
        id: "1",
        studentId: "39913",
        subject: "Java",
        score: 95,
        date: "2026-12-26",
        comment: ""
    },
    {
        id: "2",
        studentId: "39913",
        subject: "Database",
        score: 88,
        date: "2026-12-26",
        comment: ""
    },
    {
        id: "3",
        studentId: "39913",
        subject: "Design Patterns",
        score: 90,
        date: "2026-12-26",
        comment: "Singleton Pattern"
    },
    {
        id: "4",
        studentId: "39911",
        subject: "Java",
        score: 76,
        date: "2026-12-26",
        comment: ""
    },
    {
        id: "5",
        studentId: "39911",
        subject: "Database",
        score: 87,
        date: "2026-12-26",
        comment: ""
    },
    {
        id: "6",
        studentId: "39911",
        subject: "Design Patterns",
        score: 90,
        date: "2026-12-26",
        comment: "Singleton Pattern"
    }
];

const defaultTeachers = [
    {
        name: "Баймуратов Олимжон Абдухакимович",
        subject: "Design Patterns",
        email: "olymzhon.baimuratov@iitu.edu.kz"
    },
    {
        name: "Alex Morgan",
        subject: "Java Programming",
        email: "alex.morgan@iitu.edu.kz"
    },
    {
        name: "Daniel Smith",
        subject: "Database Systems",
        email: "daniel.smith@iitu.edu.kz"
    }
];

// Separate versioned storage prevents old sample data from interfering.
let students = JSON.parse(
    localStorage.getItem("universityStudents_v2")
);

if (!students) {
    students = defaultStudents;
    localStorage.setItem(
        "universityStudents_v2",
        JSON.stringify(students)
    );
}

let grades = JSON.parse(
    localStorage.getItem("universityGrades_v2")
);

if (!grades) {
    grades = defaultGrades;
    localStorage.setItem(
        "universityGrades_v2",
        JSON.stringify(grades)
    );
}

const teachers = defaultTeachers;


// HELPERS

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function saveStudents() {
    localStorage.setItem(
        "universityStudents_v2",
        JSON.stringify(students)
    );
}

function saveGrades() {
    localStorage.setItem(
        "universityGrades_v2",
        JSON.stringify(grades)
    );
}


// NAVIGATION

const pageNames = {
    dashboard: "Dashboard",
    settings: "University Settings",
    students: "Students",
    grades: "Gradebook",
    teachers: "Teachers",
    singleton: "Singleton Test"
};

document.querySelectorAll(".nav-link").forEach(button => {
    button.addEventListener("click", () => {
        const pageName = button.dataset.page;

        document.querySelectorAll(".page").forEach(page => {
            page.classList.remove("active");
        });

        document.querySelectorAll(".nav-link").forEach(item => {
            item.classList.remove("active");
        });

        document.getElementById(pageName).classList.add("active");
        button.classList.add("active");

        document.getElementById("pageTitle").textContent =
            pageNames[pageName];
    });
});


// UNIVERSITY SETTINGS

function loadSettings() {
    const settings = university.settings;

    document.getElementById("universityName").value =
        settings.universityName;

    document.getElementById("academicYear").value =
        settings.academicYear;

    document.getElementById("faculty").value =
        settings.faculty;

    document.getElementById("semester").value =
        settings.semester;
}

document.getElementById("settingsForm").addEventListener("submit", event => {
    event.preventDefault();

    university.updateSettings({
        universityName: document.getElementById("universityName").value,
        academicYear: document.getElementById("academicYear").value,
        faculty: document.getElementById("faculty").value,
        semester: Number(document.getElementById("semester").value)
    });

    document.getElementById("settingsMessage").textContent =
        "Settings successfully saved!";

    renderDashboard();
});


// STUDENTS

function renderStudents() {
    const table = document.getElementById("studentTable");
    const empty = document.getElementById("emptyStudents");

    table.innerHTML = "";
    empty.style.display = students.length ? "none" : "block";

    students.forEach(student => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(student.name)}</td>
            <td>${escapeHTML(student.studentNumber)}</td>
            <td>${escapeHTML(student.email)}</td>
            <td>
                <button class="action-btn delete-btn"
                    data-delete-student="${escapeHTML(student.id)}">
                    Delete
                </button>
            </td>
        `;

        table.appendChild(row);
    });

    loadStudentOptions();
    renderStudentAverages();
    renderDashboard();
}

document.getElementById("studentForm").addEventListener("submit", event => {
    event.preventDefault();

    const student = {
        id: Date.now().toString(),
        name: document.getElementById("studentName").value.trim(),
        studentNumber: document.getElementById("studentNumber").value.trim(),
        email: document.getElementById("studentEmail").value.trim()
    };

    if (students.some(item =>
        item.studentNumber === student.studentNumber
    )) {
        alert("This student number already exists.");
        return;
    }

    students.push(student);

    saveStudents();
    renderStudents();

    event.target.reset();
});

document.getElementById("studentTable").addEventListener("click", event => {
    const button = event.target.closest("[data-delete-student]");

    if (!button) return;

    const id = button.dataset.deleteStudent;

    if (!confirm("Delete this student and their grades?")) return;

    students = students.filter(student => student.id !== id);
    grades = grades.filter(grade => grade.studentId !== id);

    saveStudents();
    saveGrades();

    renderStudents();
    renderGrades();
});


// GRADEBOOK

function loadStudentOptions() {
    const select = document.getElementById("gradeStudent");
    const previousValue = select.value;

    select.innerHTML = '<option value="">Select Student</option>';

    students.forEach(student => {
        const option = document.createElement("option");

        option.value = student.id;
        option.textContent = student.name;

        select.appendChild(option);
    });

    if (students.some(student => student.id === previousValue)) {
        select.value = previousValue;
    }
}

document.getElementById("gradeForm").addEventListener("submit", event => {
    event.preventDefault();

    const studentId = document.getElementById("gradeStudent").value;
    const subject = document.getElementById("gradeSubject").value.trim();
    const score = Number(document.getElementById("gradeScore").value);
    const date = document.getElementById("gradeDate").value;
    const comment = document.getElementById("gradeComment").value.trim();

    if (!students.some(student => student.id === studentId)) {
        alert("Please select a student.");
        return;
    }

    if (!Number.isFinite(score) || score < 0 || score > 100) {
        alert("Score must be between 0 and 100.");
        return;
    }

    grades.push({
        id: Date.now().toString(),
        studentId,
        subject,
        score,
        date,
        comment
    });

    saveGrades();
    renderGrades();

    event.target.reset();

    document.getElementById("gradeDate").value =
        new Date().toISOString().split("T")[0];

    document.getElementById("gradeMessage").textContent =
        "Grade successfully added!";
});

function renderGrades() {
    const table = document.getElementById("gradeTable");
    const empty = document.getElementById("emptyGrades");

    table.innerHTML = "";

    const visibleGrades = grades.filter(grade =>
        students.some(student => student.id === grade.studentId)
    );

    empty.style.display = visibleGrades.length ? "none" : "block";

    visibleGrades.forEach(grade => {
        const student = students.find(
            item => item.id === grade.studentId
        );

        let gradeClass = "grade-low";

        if (grade.score >= 85) {
            gradeClass = "grade-good";
        } else if (grade.score >= 60) {
            gradeClass = "grade-medium";
        }

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(student.name)}</td>
            <td>${escapeHTML(grade.subject)}</td>
            <td class="${gradeClass}">${grade.score}/100</td>
            <td>${escapeHTML(grade.date)}</td>
            <td>${escapeHTML(grade.comment || "-")}</td>
            <td>
                <button class="action-btn edit-btn"
                    data-edit-grade="${escapeHTML(grade.id)}">
                    Edit
                </button>
                <button class="action-btn delete-btn"
                    data-delete-grade="${escapeHTML(grade.id)}">
                    Delete
                </button>
            </td>
        `;

        table.appendChild(row);
    });

    updateGradeStatistics();
    renderStudentAverages();
}

document.getElementById("gradeTable").addEventListener("click", event => {
    const editButton = event.target.closest("[data-edit-grade]");
    const deleteButton = event.target.closest("[data-delete-grade]");

    if (editButton) {
        editGrade(editButton.dataset.editGrade);
    }

    if (deleteButton) {
        deleteGrade(deleteButton.dataset.deleteGrade);
    }
});

function editGrade(id) {
    const grade = grades.find(item => item.id === id);

    if (!grade) return;

    const newScore = prompt("Enter new score (0-100):", grade.score);

    if (newScore === null || newScore.trim() === "") return;

    const score = Number(newScore);

    if (!Number.isFinite(score) || score < 0 || score > 100) {
        alert("Score must be between 0 and 100.");
        return;
    }

    grade.score = score;

    saveGrades();
    renderGrades();
}

function deleteGrade(id) {
    if (!confirm("Delete this grade?")) return;

    grades = grades.filter(grade => grade.id !== id);

    saveGrades();
    renderGrades();
}

function updateGradeStatistics() {
    const total = grades.filter(grade =>
        students.some(student => student.id === grade.studentId)
    ).length;

    const validGrades = grades.filter(grade =>
        students.some(student => student.id === grade.studentId)
    );

    const average = total
        ? validGrades.reduce((sum, grade) => sum + Number(grade.score), 0) / total
        : 0;

    document.getElementById("totalGrades").textContent = total;
    document.getElementById("averageGrade").textContent = average.toFixed(1);

    document.getElementById("dashboardGrades").textContent = total;
    document.getElementById("dashboardAverage").textContent =
        average.toFixed(1);
}

function renderStudentAverages() {
    const table = document.getElementById("averageTable");

    table.innerHTML = "";

    students.forEach(student => {
        const studentGrades = grades.filter(
            grade => grade.studentId === student.id
        );

        const average = studentGrades.length
            ? studentGrades.reduce(
                (sum, grade) => sum + Number(grade.score), 0
            ) / studentGrades.length
            : 0;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(student.name)}</td>
            <td>${studentGrades.length}</td>
            <td>${average.toFixed(1)}</td>
        `;

        table.appendChild(row);
    });
}


// TEACHERS

function renderTeachers() {
    const table = document.getElementById("teacherTable");

    table.innerHTML = "";

    teachers.forEach(teacher => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(teacher.name)}</td>
            <td>${escapeHTML(teacher.subject)}</td>
            <td>${escapeHTML(teacher.email)}</td>
        `;

        table.appendChild(row);
    });
}


// DASHBOARD

function renderDashboard() {
    const settings = university.settings;

    document.getElementById("dashboardStudents").textContent =
        students.length;

    document.getElementById("dashboardTeachers").textContent =
        teachers.length;

    document.getElementById("dashboardUniversity").textContent =
        settings.universityName;

    document.getElementById("dashboardYear").textContent =
        settings.academicYear;

    document.getElementById("dashboardFaculty").textContent =
        settings.faculty;

    document.getElementById("dashboardSemester").textContent =
        settings.semester;

    updateGradeStatistics();
}


// SINGLETON TEST

document.getElementById("testSingleton").addEventListener("click", () => {
    const firstObject = University.getInstance();
    const secondObject = University.getInstance();

    const result = firstObject === secondObject;

    document.getElementById("singletonResult").textContent = result
        ? "Success! Both objects are the same instance."
        : "Singleton test failed.";
});


// INITIALIZATION

function initializeApplication() {
    loadSettings();
    renderStudents();
    renderGrades();
    renderTeachers();
    renderDashboard();

    document.getElementById("gradeDate").value =
        new Date().toISOString().split("T")[0];
}

initializeApplication();
