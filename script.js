// Get complaints from browser storage
let complaints = JSON.parse(localStorage.getItem("complaints")) || [];


// Get the form
const complaintForm = document.getElementById("complaintForm");


// When the form is submitted
complaintForm.addEventListener("submit", function(event) {

    // Stop the page from refreshing
    event.preventDefault();


    // Get values from the form
    const residentName = document.getElementById("residentName").value.trim();
    const roomNumber = document.getElementById("roomNumber").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value.trim();
    const priority = document.getElementById("priority").value;
    const additionalInfo = document.getElementById("additionalInfo").value.trim();


    // Validate required fields
    if (
        residentName === "" ||
        roomNumber === "" ||
        contact === "" ||
        category === "" ||
        description === "" ||
        priority === ""
    ) {

        showMessage("Please fill all required fields.", "red");

        return;
    }


    // Check phone number
    if (!/^[0-9]{10}$/.test(contact)) {

        showMessage("Please enter a valid 10-digit contact number.", "red");

        return;
    }


    // Create a new complaint
    const complaint = {

        id: Date.now(),

        residentName: residentName,

        roomNumber: roomNumber,

        contact: contact,

        category: category,

        description: description,

        date: new Date().toLocaleDateString(),

        priority: priority,

        status: "Pending",

        additionalInfo: additionalInfo
    };


    // Add complaint to array
    complaints.push(complaint);


    // Save complaints
    saveComplaints();


    // Clear the form
    complaintForm.reset();


    // Display success message
    showMessage("Complaint submitted successfully!", "green");


    // Display complaints
    displayComplaints();

});


// Save complaints in browser
function saveComplaints() {

    localStorage.setItem(
        "complaints",
        JSON.stringify(complaints)
    );
}


// Display complaints
function displayComplaints() {

    const complaintList =
        document.getElementById("complaintList");

    complaintList.innerHTML = "";


    // Get search value
    const searchText =
        document.getElementById("search").value.toLowerCase();


    // Get status filter
    const statusFilter =
        document.getElementById("statusFilter").value;


    // Get category filter
    const categoryFilter =
        document.getElementById("categoryFilter").value;


    // Filter complaints
    const filteredComplaints = complaints.filter(function(complaint) {

        const searchMatch =
            complaint.residentName.toLowerCase().includes(searchText) ||
            complaint.roomNumber.toLowerCase().includes(searchText);

        const statusMatch =
            statusFilter === "All" ||
            complaint.status === statusFilter;

        const categoryMatch =
            categoryFilter === "All" ||
            complaint.category === categoryFilter;


        return searchMatch && statusMatch && categoryMatch;

    });


    // If no complaints
    if (filteredComplaints.length === 0) {

        complaintList.innerHTML =
            "<p>No complaints found.</p>";

        return;
    }


    // Display each complaint
    filteredComplaints.forEach(function(complaint) {

        const card = document.createElement("div");

        card.className = "complaint-card";


        // Status CSS class
        let statusClass = "";

        if (complaint.status === "Pending") {
            statusClass = "pending";
        }

        else if (complaint.status === "In Progress") {
            statusClass = "progress";
        }

        else if (complaint.status === "Resolved") {
            statusClass = "resolved";
        }

        else if (complaint.status === "Cancelled") {
            statusClass = "cancelled";
        }


        card.innerHTML = `

            <h3>Complaint #${complaint.id}</h3>

            <p>
                <strong>Resident:</strong>
                ${complaint.residentName}
            </p>

            <p>
                <strong>Room:</strong>
                ${complaint.roomNumber}
            </p>

            <p>
                <strong>Category:</strong>
                ${complaint.category}
            </p>

            <p>
                <strong>Priority:</strong>
                ${complaint.priority}
            </p>

            <p>
                <strong>Date:</strong>
                ${complaint.date}
            </p>

            <p>
                <strong>Status:</strong>

                <span class="status ${statusClass}">
                    ${complaint.status}
                </span>

            </p>

            <div class="card-buttons">

                <button onclick="viewComplaint(${complaint.id})">
                    View Details
                </button>

                <button onclick="updateStatus(${complaint.id})">
                    Update Status
                </button>

                <button onclick="editComplaint(${complaint.id})">
                    Edit
                </button>

                <button class="delete-btn"
                    onclick="deleteComplaint(${complaint.id})">
                    Delete
                </button>

            </div>
        `;


        complaintList.appendChild(card);

    });

}


// Search complaints
document.getElementById("search")
    .addEventListener("input", displayComplaints);


// Status filter
document.getElementById("statusFilter")
    .addEventListener("change", displayComplaints);


// Category filter
document.getElementById("categoryFilter")
    .addEventListener("change", displayComplaints);


// View complaint details
function viewComplaint(id) {

    const complaint =
        complaints.find(function(item) {
            return item.id === id;
        });


    if (!complaint) {
        return;
    }


    const details =
        document.getElementById("complaintDetails");


    details.innerHTML = `

        <p><strong>Complaint ID:</strong> ${complaint.id}</p>

        <p><strong>Resident:</strong> ${complaint.residentName}</p>

        <p><strong>Room:</strong> ${complaint.roomNumber}</p>

        <p><strong>Contact:</strong> ${complaint.contact}</p>

        <p><strong>Category:</strong> ${complaint.category}</p>

        <p><strong>Description:</strong> ${complaint.description}</p>

        <p><strong>Date:</strong> ${complaint.date}</p>

        <p><strong>Priority:</strong> ${complaint.priority}</p>

        <p><strong>Status:</strong> ${complaint.status}</p>

        <p><strong>Additional Information:</strong>
            ${complaint.additionalInfo || "None"}
        </p>
    `;


    document.getElementById("detailsModal").style.display = "block";
}


// Close popup
function closeModal() {

    document.getElementById("detailsModal")
        .style.display = "none";
}


// Update status
function updateStatus(id) {

    const complaint =
        complaints.find(function(item) {
            return item.id === id;
        });


    if (!complaint) {
        return;
    }


    const newStatus = prompt(
        "Enter status: Pending, In Progress, Resolved or Cancelled",
        complaint.status
    );


    if (
        newStatus === "Pending" ||
        newStatus === "In Progress" ||
        newStatus === "Resolved" ||
        newStatus === "Cancelled"
    ) {

        complaint.status = newStatus;

        saveComplaints();

        displayComplaints();

        showMessage("Complaint status updated.", "green");

    }

    else {

        alert("Invalid status.");

    }

}


// Edit complaint
function editComplaint(id) {

    const complaint =
        complaints.find(function(item) {
            return item.id === id;
        });


    if (!complaint) {
        return;
    }


    const newDescription =
        prompt(
            "Enter new description:",
            complaint.description
        );


    if (newDescription !== null &&
        newDescription.trim() !== "") {

        complaint.description =
            newDescription.trim();

        saveComplaints();

        displayComplaints();

        showMessage("Complaint updated successfully.", "green");
    }

}


// Delete complaint
function deleteComplaint(id) {

    const confirmation =
        confirm("Are you sure you want to delete this complaint?");


    if (!confirmation) {
        return;
    }


    complaints =
        complaints.filter(function(complaint) {
            return complaint.id !== id;
        });


    saveComplaints();

    displayComplaints();

    showMessage("Complaint deleted successfully.", "green");

}


// Show success/error message
function showMessage(text, color) {

    const message =
        document.getElementById("message");

    message.textContent = text;

    message.style.color = color;


    setTimeout(function() {

        message.textContent = "";

    }, 3000);

}


// Display complaints when page loads
displayComplaints();