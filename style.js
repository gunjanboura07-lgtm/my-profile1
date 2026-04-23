// ✅ Dark Mode Toggle
function toggleMode() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("mode", "dark");
    } else {
        localStorage.setItem("mode", "light");
    }
}

// ✅ Load Saved Mode
window.onload = function () {
    let mode = localStorage.getItem("mode");
    if (mode === "dark") {
        document.body.classList.add("dark");
    }
};

// ✅ Show / Hide About Section
function toggleContent() {
    let text = document.getElementById("aboutText");

    if (text.style.display === "none") {
        text.style.display = "block";
    } else {
        text.style.display = "none";
    }
}

// ✅ To-Do List
function addTask() {
    let task = document.getElementById("task").value;

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");
    li.innerText = task;

    // Remove task on click
    li.onclick = function () {
        li.remove();
    };

    document.getElementById("list").appendChild(li);
    document.getElementById("task").value = "";
}

// ✅ Form Validation
function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    let valid = true;

    // Name validation
    if (name === "") {
        document.getElementById("nameError").innerHTML = "Name is required!";
        valid = false;
    } else {
        document.getElementById("nameError").innerHTML = "";
    }

    // Email validation
    if (email === "") {
        document.getElementById("emailError").innerHTML = "Email is required!";
        valid = false;
    } else {
        document.getElementById("emailError").innerHTML = "";
    }

    if (valid) {
        alert("Form submitted successfully!");
    }

    return valid;
}