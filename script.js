const API = "http://localhost:5000/api/students";

let editId = null;

// Add or Update student
document.getElementById("form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const btn = document.querySelector("button[type='submit']");
    btn.disabled = true;
    btn.innerText = "Processing...";

    const student = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        course: document.getElementById("course").value,
        email: document.getElementById("email").value
    };

    if (editId) {
        // UPDATE student
        await fetch(API + "/" + editId, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(student)
        });
    } else {
        // ADD student
        await fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(student)
        });
    }

    // RESET EVERYTHING
    editId = null;
    btn.disabled = false;
    btn.innerText = "Add Student";

    document.getElementById("form").reset();
    loadStudents();
});

// Load students
async function loadStudents() {
    const list = document.getElementById("list");
    list.innerHTML = "<p style='color:white'>Loading...</p>";

    const res = await fetch(API);
    const data = await res.json();

    list.innerHTML = "";

    if (data.length === 0) {
        list.innerHTML = "<p style='color:white'>No students added yet 🚫</p>";
        return;
    }

    data.forEach(s => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span><b>${s.name}</b><br>${s.course}</span>
            <div>
                <button class="edit-btn" onclick="editStudent('${s._id}', '${s.name}', '${s.age}', '${s.course}', '${s.email}')">Edit</button>
                <button class="delete-btn" onclick="deleteStudent('${s._id}')">Delete</button>
            </div>
        `;
        list.appendChild(li);
    });
}

// Delete
window.deleteStudent = async function(id) {
    const confirmDelete = confirm("Are you sure you want to delete this student?");
    if (!confirmDelete) return;

    await fetch(API + "/" + id, {
        method: "DELETE"
    });

    loadStudents();
}

// Edit
window.editStudent = function(id, name, age, course, email) {
    document.getElementById("name").value = name;
    document.getElementById("age").value = age;
    document.getElementById("course").value = course;
    document.getElementById("email").value = email;

    document.querySelector("button[type='submit']").innerText = "Update Student";

    editId = id;
}

// Search
function searchStudent() {
    const input = document.getElementById("search").value.toLowerCase();
    const items = document.querySelectorAll("#list li");

    items.forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(input) ? "" : "none";
    });
}

// Load on start
loadStudents();