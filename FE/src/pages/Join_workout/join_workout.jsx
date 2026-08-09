import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import "./join_workout.css";


const workouts = [

    {
        title: "Push-ups",
        category: "Warm-up",
        difficulty: "Beginner",
        image: "https://images.unsplash.com/photo-1598971639058-a58b6fc2b49b?w=600",
        description: "Great warm-up exercise for chest and arms.",
        route: "/pushup_counter"
    },
    {
        title: "Jumping Jacks",
        category: "Warm-up",
        difficulty: "Beginner",
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600",
        description: "Increase heart rate before training."
    },
    {
        title: "Bench Press",
        category: "Chest",
        difficulty: "Intermediate",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600",
        description: "Primary exercise for chest development."
    },
    {
        title: "Incline Dumbbell Press",
        category: "Chest",
        difficulty: "Intermediate",
        image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600",
        description: "Focuses on the upper chest."
    },
    {
        title: "Lat Pulldown",
        category: "Back",
        difficulty: "Beginner",
        image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600",
        description: "Develops lats and upper back."
    },
    {
        title: "Barbell Row",
        category: "Back",
        difficulty: "Advanced",
        image: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=600",
        description: "Builds overall back thickness."
    },
    {
        title: "Shoulder Press",
        category: "Shoulders",
        difficulty: "Intermediate",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600",
        description: "Targets all three deltoid heads."
    },
    {
        title: "Lateral Raise",
        category: "Shoulders",
        difficulty: "Beginner",
        image: "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=600",
        description: "Build wider shoulders."
    },
    {
        title: "Barbell Squat",
        category: "Legs",
        difficulty: "Intermediate",
        image: "https://images.unsplash.com/photo-1434596922112-19c563067271?w=600",
        description: "King of leg exercises."
    }
];

const categories = [
    "All",
    "Warm-up",
    "Chest",
    "Back",
    "Shoulders",
    "Legs"
];

const JoinWorkout = () => {
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [difficulty, setDifficulty] = useState("All");

    const filteredWorkouts = workouts.filter((workout) => {

        const matchesSearch =
            workout.title.toLowerCase().includes(search.toLowerCase());

        const matchesCategory =
            category === "All" || workout.category === category;

        const matchesDifficulty =
            difficulty === "All" || workout.difficulty === difficulty;

        return matchesSearch && matchesCategory && matchesDifficulty;
    });

    return (
        <div className="join-workout-page">
            <Sidebar />

            <main className="main-content">

                <h2>Workout Programs</h2>

                <div className="exercise-navbar">

                    <input
                        type="text"
                        placeholder="Search exercise..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        {categories.map((cat) => (
                            <option key={cat}>{cat}</option>
                        ))}
                    </select>

                    <select
                        value={difficulty}
                        onChange={(e) => setDifficulty(e.target.value)}
                    >
                        <option>All</option>
                        <option>Beginner</option>
                        <option>Intermediate</option>
                        <option>Advanced</option>
                    </select>

                </div>

                <div className="workout-grid">

                    {filteredWorkouts.map((workout, index) => (

                        <div className="workout-card" key={index}>

                            <img src={workout.image} alt={workout.title} />

                            <div className="workout-content">

                                <span className="badge">{workout.category}</span>

                                <h3>{workout.title}</h3>

                                <p>{workout.description}</p>

                                <small>{workout.difficulty}</small>

                                {/* <button>Start Workout</button> */}
                                <button
                                    onClick={() => {
                                        if (workout.route) {
                                            navigate(workout.route);
                                        } else {
                                            alert("Coming Soon!");
                                        }
                                    }}
                                >
                                    Start Workout
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            </main>

        </div>
    );
};

export default JoinWorkout;