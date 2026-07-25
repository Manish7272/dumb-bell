import React from "react";
import Layout from "../../components/Layout";
import "./Analytics_Dashboard.css";

const analyticsData = [
    {
        exercise: "Push-ups",
        category: "Warm-up",
        difficulty: "Beginner",
        members: 120,
        completed: 105,
        duration: "10 min",
        calories: 80,
        trainer: "John",
        rating: 4.8,
    },
    {
        exercise: "Jumping Jacks",
        category: "Warm-up",
        difficulty: "Beginner",
        members: 90,
        completed: 82,
        duration: "8 min",
        calories: 70,
        trainer: "Emma",
        rating: 4.6,
    },
    {
        exercise: "Bench Press",
        category: "Chest",
        difficulty: "Intermediate",
        members: 150,
        completed: 132,
        duration: "35 min",
        calories: 320,
        trainer: "Alex",
        rating: 4.9,
    },
    {
        exercise: "Incline Dumbbell Press",
        category: "Chest",
        difficulty: "Intermediate",
        members: 96,
        completed: 81,
        duration: "30 min",
        calories: 280,
        trainer: "Alex",
        rating: 4.7,
    },
    {
        exercise: "Lat Pulldown",
        category: "Back",
        difficulty: "Beginner",
        members: 102,
        completed: 88,
        duration: "25 min",
        calories: 240,
        trainer: "David",
        rating: 4.8,
    },
    {
        exercise: "Barbell Row",
        category: "Back",
        difficulty: "Advanced",
        members: 75,
        completed: 63,
        duration: "30 min",
        calories: 310,
        trainer: "David",
        rating: 4.9,
    },
    {
        exercise: "Shoulder Press",
        category: "Shoulders",
        difficulty: "Intermediate",
        members: 110,
        completed: 95,
        duration: "28 min",
        calories: 260,
        trainer: "Sarah",
        rating: 4.8,
    },
    {
        exercise: "Lateral Raise",
        category: "Shoulders",
        difficulty: "Beginner",
        members: 94,
        completed: 86,
        duration: "18 min",
        calories: 170,
        trainer: "Sarah",
        rating: 4.6,
    },
    {
        exercise: "Barbell Squat",
        category: "Legs",
        difficulty: "Intermediate",
        members: 130,
        completed: 114,
        duration: "40 min",
        calories: 420,
        trainer: "Michael",
        rating: 4.9,
    },
];

const Analytics_Dashboard = () => {
    return (
        <Layout>
            <div className="analytics-container">

                <h1>Gym Analytics Dashboard</h1>

                <div className="kpi-grid">

                    <div className="kpi-card">
                        <h2>350</h2>
                        <p>Total Members</p>
                    </div>

                    <div className="kpi-card">
                        <h2>9</h2>
                        <p>Workout Programs</p>
                    </div>

                    <div className="kpi-card">
                        <h2>846</h2>
                        <p>Completed Workouts</p>
                    </div>

                    <div className="kpi-card">
                        <h2>2,150</h2>
                        <p>Total Calories</p>
                    </div>

                    <div className="kpi-card">
                        <h2>28 min</h2>
                        <p>Avg Duration</p>
                    </div>

                    <div className="kpi-card">
                        <h2>91%</h2>
                        <p>Completion Rate</p>
                    </div>

                </div>

                <div className="table-card">

                    <table>

                        <thead>

                            <tr>
                                <th>Exercise</th>
                                <th>Category</th>
                                <th>Difficulty</th>
                                <th>Members</th>
                                <th>Completed</th>
                                <th>Avg Duration</th>
                                <th>Calories</th>
                                <th>Trainer</th>
                                <th>Rating</th>
                            </tr>

                        </thead>

                        <tbody>

                            {analyticsData.map((item, index) => (

                                <tr key={index}>
                                    <td>{item.exercise}</td>
                                    <td>{item.category}</td>
                                    <td>
                                        <span className={`badge ${item.difficulty.toLowerCase()}`}>
                                            {item.difficulty}
                                        </span>
                                    </td>
                                    <td>{item.members}</td>
                                    <td>{item.completed}</td>
                                    <td>{item.duration}</td>
                                    <td>{item.calories} kcal</td>
                                    <td>{item.trainer}</td>
                                    <td className="rating">⭐ {item.rating}</td>
                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>
        </Layout>
    );
};

export default Analytics_Dashboard;