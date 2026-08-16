const express = require("express");

const app = express();

const PORT = 3000;

// Allows Express to read JSON data from Postman
app.use(express.json());


// Temporary complaint data
let complaints = [
    {
        id: 1,
        residentName: "Hassan",
        roomNumber: "A-204",
        contact: "9876543210",
        category: "Plumbing",
        description: "Water is leaking from the bathroom tap.",
        date: "2026-08-16",
        priority: "High",
        status: "Pending",
        additionalInfo: "Please fix it quickly."
    }
];


// Home API
app.get("/", function (req, res) {
    res.send("Apartment Complaint Management API is running");
});


// 1. CREATE COMPLAINT
app.post("/complaints", function (req, res) {

    const {
        residentName,
        roomNumber,
        contact,
        category,
        description,
        priority,
        additionalInfo
    } = req.body;


    // Validation
    if (
        !residentName ||
        !roomNumber ||
        !contact ||
        !category ||
        !description ||
        !priority
    ) {
        return res.status(400).json({
            message: "Please provide all required fields"
        });
    }


    // Validate contact number
    if (!/^[0-9]{10}$/.test(contact)) {
        return res.status(400).json({
            message: "Contact number must contain 10 digits"
        });
    }


    // Create complaint
    const newComplaint = {

        id: complaints.length + 1,

        residentName,

        roomNumber,

        contact,

        category,

        description,

        date: new Date().toISOString().split("T")[0],

        priority,

        status: "Pending",

        additionalInfo: additionalInfo || ""

    };


    complaints.push(newComplaint);


    res.status(201).json({
        message: "Complaint created successfully",
        complaint: newComplaint
    });

});


// 2. GET ALL COMPLAINTS
app.get("/complaints", function (req, res) {

    res.json(complaints);

});


// 3. GET SINGLE COMPLAINT
app.get("/complaints/:id", function (req, res) {

    const id = Number(req.params.id);


    const complaint = complaints.find(function (item) {
        return item.id === id;
    });


    if (!complaint) {

        return res.status(404).json({
            message: "Complaint not found"
        });

    }


    res.json(complaint);

});


// 4. UPDATE COMPLAINT
app.put("/complaints/:id", function (req, res) {

    const id = Number(req.params.id);


    const complaint = complaints.find(function (item) {
        return item.id === id;
    });


    if (!complaint) {

        return res.status(404).json({
            message: "Complaint not found"
        });

    }


    const {
        residentName,
        roomNumber,
        contact,
        category,
        description,
        priority,
        additionalInfo
    } = req.body;


    // Update only supplied information

    if (residentName !== undefined) {
        complaint.residentName = residentName;
    }

    if (roomNumber !== undefined) {
        complaint.roomNumber = roomNumber;
    }

    if (contact !== undefined) {

        if (!/^[0-9]{10}$/.test(contact)) {

            return res.status(400).json({
                message: "Contact number must contain 10 digits"
            });

        }

        complaint.contact = contact;
    }

    if (category !== undefined) {
        complaint.category = category;
    }

    if (description !== undefined) {
        complaint.description = description;
    }

    if (priority !== undefined) {
        complaint.priority = priority;
    }

    if (additionalInfo !== undefined) {
        complaint.additionalInfo = additionalInfo;
    }


    res.json({
        message: "Complaint updated successfully",
        complaint: complaint
    });

});


// 5. UPDATE STATUS
app.patch("/complaints/:id/status", function (req, res) {

    const id = Number(req.params.id);

    const { status } = req.body;


    const validStatuses = [
        "Pending",
        "In Progress",
        "Resolved",
        "Cancelled"
    ];


    if (!validStatuses.includes(status)) {

        return res.status(400).json({
            message: "Invalid status"
        });

    }


    const complaint = complaints.find(function (item) {
        return item.id === id;
    });


    if (!complaint) {

        return res.status(404).json({
            message: "Complaint not found"
        });

    }


    complaint.status = status;


    res.json({
        message: "Complaint status updated successfully",
        complaint: complaint
    });

});


// 6. DELETE COMPLAINT
app.delete("/complaints/:id", function (req, res) {

    const id = Number(req.params.id);


    const index = complaints.findIndex(function (item) {
        return item.id === id;
    });


    if (index === -1) {

        return res.status(404).json({
            message: "Complaint not found"
        });

    }


    const deletedComplaint = complaints.splice(index, 1);


    res.json({
        message: "Complaint deleted successfully",
        complaint: deletedComplaint[0]
    });

});


// Start server
app.listen(PORT, function () {

    console.log(`Server running at http://localhost:${PORT}`);

});