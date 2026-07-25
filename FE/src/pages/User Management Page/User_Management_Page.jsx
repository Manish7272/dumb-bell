import React from 'react'
import Layout from '../../components/Layout';

import { useEffect, useState } from "react";
import "./User_Management_Page.css";
import { getUserApi, addUserApi, updateUserApi, deleteUserApi } from "../../services/User_Management_services"

function User_Management_Panel() {
    const [students, setStudents] = useState([]);
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [city, setCity] = useState("");
    const [editId, setEditId] = useState(null);

    const getStudents = async () => {
        try {
            const data = await getUserApi();
            setStudents(data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        getStudents();
    }, []);



    const addStudent = async () => {

        await addUserApi({
            name,
            age: Number(age),
            city
        });

        getStudents();

        setName("");
        setAge("");
        setCity("");
    };

    const deleteStudent = async (id) => {

        await deleteUserApi(id)
        getStudents();
    }

    const editStudent = (student) => {

        setEditId(student._id);
        setName(student.name);
        setAge(student.age);
        setCity(student.city);

    }

    const updateStudent = async () => {

        await updateUserApi(editId, {
            name,
            age: Number(age),
            city
        });

        setEditId(null);

        setName("");
        setAge("");
        setCity("");

        getStudents();

    };




    return (
        <Layout >
            <div className="app">

                <div className="card">

                    <h2>Student Management System</h2>

                    <div className="form">

                        <input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter Name"
                        />

                        <input
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                            placeholder="Enter Age"
                        />

                        <input
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="Enter City"
                        />

                        {editId ? (
                            <button className="updateBtn" onClick={updateStudent}>
                                Update Student
                            </button>
                        ) : (
                            <button className="addBtn" onClick={addStudent}>
                                Add Student
                            </button>
                        )}

                    </div>

                </div>

                <div className="tableCard">

                    <h2>Student List</h2>

                    <table>

                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Age</th>
                                <th>City</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {students.map((student) => (

                                <tr key={student._id}>

                                    <td>{student.name}</td>

                                    <td>{student.age}</td>

                                    <td>{student.city}</td>

                                    <td>

                                        <button
                                            className="editBtn"
                                            onClick={() => editStudent(student)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="deleteBtn"
                                            onClick={() => deleteStudent(student._id)}
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>
        </Layout>
    );
}

export default User_Management_Panel;