function initAdminData() {
    if (!localStorage.getItem("admin")) {
        const admins = [
            { name: "admin", password: "Aa@123456" },
            { name: "admin2", password: "admin123admin" }
        ];
        localStorage.setItem("admin", JSON.stringify(admins));
    }
}

function init() {
    initAdminData();
    initAuthEvents();
    initStudentEvents();
    updateUI();
    renderStudents();
};

init();

function initAuthEvents() {
    const loginBtn = document.getElementById("loginBtn");
    const logoutBtn = document.getElementById("logoutBtn");

    loginBtn.addEventListener("click", function () {
        const name = document.getElementById("loginName").value;
        const password = document.getElementById("loginPassword").value;

        const admins = JSON.parse(localStorage.getItem("admin")) || [];

        const validUser = admins.find(
            acc => acc.name === name && acc.password === password
        );

        if (validUser) {
            localStorage.setItem("isLoggedIn", "true");
            updateUI();
        } else {
            alert("Invalid account");
        }
    });

    logoutBtn.addEventListener("click", function () {
        localStorage.removeItem("isLoggedIn");
        updateUI();
    });
}

function updateUI() {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    const loginModal = document.getElementById("loginModal");
    const logoutBtn = document.getElementById("logoutBtn");
    const mainContent = document.getElementById("mainContent");

    if (isLoggedIn) {
        loginModal.style.display = "none";
        logoutBtn.style.display = "block";
        mainContent.style.display = "flex";
    } else {
        loginModal.style.display = "flex";
        logoutBtn.style.display = "none";
        mainContent.style.display = "none";
    }
}

function initStudentEvents() {
    const form = document.getElementById("studentForm");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        let students = JSON.parse(localStorage.getItem("students")) || [];

        const id = document.getElementById('id').value;
        const name = document.getElementById('name').value;
        const birthday = document.getElementById('birthday').value;
        const phoneNumber = document.getElementById('phoneNumber').value;

        if (!validation(name, birthday, phoneNumber)) return;

        const existingIndex = students.findIndex(s => s.id === id);

        if (existingIndex !== -1) {
            students[existingIndex] = { id, name, birthday, phoneNumber };
        } else {
            students.push({ id, name, birthday, phoneNumber });
        }

        localStorage.setItem("students", JSON.stringify(students));
        renderStudents();
        form.reset();
    });
}

function validation(name, birthday, phoneNumber) {
    const today = new Date();
    const birthDate = new Date(birthday);

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || 
       (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    if (age < 18) {
        alert("Student must be at least 18 years old.");
        return false;
    }

    if (name.length < 5 || name.length > 15) {
        alert("Name must be between 5 and 15 characters.");
        return false;
    }

    if (phoneNumber.length < 10 || phoneNumber.length > 10) {
        alert("Phone number must be exactly 10 digits.");
        return false;
    }

    if (!/^\d+$/.test(phoneNumber)) {
        alert("Phone number must be numeric.");
        return false;
    }

    return true;
}

function renderStudents() {
    const tableBody = document.querySelector('#studentTable tbody');
    tableBody.innerHTML = "";

    const students = JSON.parse(localStorage.getItem("students")) || [];

    students.forEach(student => {
        const row = tableBody.insertRow();
        row.insertCell(0).textContent = student.id;
        row.insertCell(1).textContent = student.name;
        row.insertCell(2).textContent = student.birthday;
        row.insertCell(3).textContent = student.phoneNumber;
    });
}
