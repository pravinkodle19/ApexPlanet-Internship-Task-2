// ==========================================
// 1. CONTACT FORM VALIDATION
// ==========================================
document
    .getElementById("contactForm")
    .addEventListener("submit", function(event) {

        // Stop page from refreshing
        event.preventDefault();
        // Get form values
        let name =
            document.getElementById("name").value.trim();

        let email =
            document.getElementById("email").value.trim();

        let subject =
            document.getElementById("subject").value.trim();

        let messageText =
            document.getElementById("messageText").value.trim();

        let message =
            document.getElementById("message");
        // Email validation pattern
        let emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        // Check empty fields
        if (
            name === "" ||
            email === "" ||
            subject === "" ||
            messageText === ""
        ) {

            message.textContent =
                "Please fill in all fields.";

            message.className = "error";

            return;
        }
        // Check email format
        if (!emailPattern.test(email)) {

            message.textContent =
                "Please enter a valid email address.";

            message.className = "error";

            return;
        }
        // Successful validation
        message.textContent =
            "Form submitted successfully!";

        message.className = "success";
        // Clear form
        document
            .getElementById("contactForm")
            .reset();

    });

// ==========================================
// 2. ADD TASK
// ==========================================

function addTask() {

    let input =
        document.getElementById("todoInput");

    let task =
        input.value.trim();


    // Check empty task
    if (task === "") {

        alert("Please enter a task.");

        return;
    }

    // Create list item
    let li =
        document.createElement("li");

    // Create task text
    let span =
        document.createElement("span");

    span.textContent = task;
    // Create delete button
    let deleteButton =
        document.createElement("button");

    deleteButton.textContent = "Delete";

    deleteButton.className = "delete-btn";
    // Delete task
    deleteButton.onclick = function() {
        li.remove();
    };
    // Add elements to list item
    li.appendChild(span);
    li.appendChild(deleteButton);

    // Add task to list
    dcument
        .getElementById("todoList")
        .appendChild(li);

    // Clear input
    input.value = "";

    input.focus();
}
// ==========================================
// 3. ADD IMAGE
// ==========================================

function addImage() {

    let input =
        document.getElementById("imageInput");

    let url =
        input.value.trim();
    // Check empty URL
    if (url === "") {

        alert("Please enter an image URL.");

        return;
    }
    // Create gallery item
    let div =
        document.createElement("div");

    div.className = "gallery-item";
    // Create image
    let image =
        document.createElement("img");

    image.src = url;

    image.alt = "User Added Image";
    // Create remove button
    let removeButton =
        document.createElement("button");

    removeButton.textContent = "X";

    removeButton.className = "remove-image";
    // Remove image
    removeButton.onclick = function() {
        div.remove();
    };
    // Add image and button
    div.appendChild(image);
    div.appendChild(removeButton);
    // Add to gallery
    document
        .getElementById("imageGallery")
        .appendChild(div);
    // Clear input
    input.value = "";
}
// ==========================================
// 4. ENTER KEY FOR TO-DO LIST
// ==========================================

document
    .getElementById("todoInput")
    .addEventListener("keypress", function(event) {

        if (event.key === "Enter") {
            addTask();
        }

    });
// ==========================================
// 5. ENTER KEY FOR IMAGE GALLERY
// ==========================================
document
    .getElementById("imageInput")
    .addEventListener("keypress", function(event) {

        if (event.key === "Enter") {
            addImage();
        }

    });