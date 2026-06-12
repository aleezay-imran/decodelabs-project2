const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON input data (Essential for handling inputs)
app.use(express.json());

// Mock Data Storage (Temporary Array as per slide guidance before database scaling)
let users = [
    { id: 1, name: "Aleezay", role: "Intern" },
    { id: 2, name: "DecodeLabs Staff", role: "Mentor" }
];

// --- STEP 3: API ENDPOINTS ---

// 1. GET Method - Data Retrieval (Safe & Idempotent)
app.get('/users', (req, res) => {
    res.status(200).json({
        success: true,
        message: "Users data retrieved successfully.",
        data: users
    });
});

// 2. POST Method - Data Creation (Unsafe & Non-idempotent)
app.post('/users', (req, res) => {
    const { name, role } = req.body;

    // Basic Data Validation
    if (!name || !role) {
        return res.status(400).json({
            success: false,
            message: "Validation Failed: Name and Role are required!"
        });
    }

    // Creating new resource
    const newUser = {
        id: users.length + 1,
        name: name,
        role: role
    };

    users.push(newUser);

    res.status(201).json({
        success: true,
        message: "User created successfully.",
        data: newUser
    });
});

// Start the Backend Engine
app.listen(PORT, () => {
    console.log(`Backend Server is running seamlessly on http://localhost:${PORT}`);
});