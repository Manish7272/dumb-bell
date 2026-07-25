// src/api/studentApi.js

const BASE_URL = "http://localhost:3200/students";

// Get all students
export const getUserApi = async () => {
    const response = await fetch(BASE_URL);
    return await response.json();
};

// Add student
export const addUserApi = async (student) => {
    const response = await fetch(BASE_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(student),
    });

    return await response.json();
};

// Update student
export const updateUserApi = async (id, student) => {
    const response = await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(student),
    });

    return await response.json();
};

// Delete student
export const deleteUserApi = async (id) => {
    const response = await fetch(`${BASE_URL}/${id}`, {
        method: "DELETE",
    });

    return await response.json();
};