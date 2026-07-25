import React, { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import Sidebar from "../../components/Sidebar";
import styles from "./Home.module.css";

const Home = () => {
    const [loggedInUser, setLoggedInUser] = useState("");

    useEffect(() => {
        setLoggedInUser(localStorage.getItem("loggedInUser") || "Member");
    }, []);

    return (
        <div className={styles.homeContainer}>
            <Sidebar />

            <main className={styles.mainContent}>

                {/* Hero */}
                <section className={styles.hero}>
                    <div>
                        <h1>Welcome Back, {loggedInUser} 💪</h1>
                        <p>
                            Every workout counts. Stay consistent and become the strongest
                            version of yourself.
                        </p>

                        <div className={styles.heroButtons}>
                            <button >Join Workout</button>
                            <button className={styles.secondary}>View Plans</button>
                        </div>
                    </div>
                </section>

                {/* Stats */}
                <section className={styles.cards}>
                    <div className={styles.card}>
                        <h2>250</h2>
                        <p>Total Members</p>
                    </div>

                    <div className={styles.card}>
                        <h2>12</h2>
                        <p>Expert Trainers</p>
                    </div>

                    <div className={styles.card}>
                        <h2>18</h2>
                        <p>Workout Classes</p>
                    </div>

                    <div className={styles.card}>
                        <h2>95%</h2>
                        <p>Member Satisfaction</p>
                    </div>
                </section>

                {/* Categories */}
                <section className={styles.categorySection}>
                    <h2>Workout Categories</h2>

                    <div className={styles.categories}>
                        <div className={styles.category}>🏋️ Strength</div>
                        <div className={styles.category}>🏃 Cardio</div>
                        <div className={styles.category}>🤸 Yoga</div>
                        <div className={styles.category}>🥊 Boxing</div>
                        <div className={styles.category}>🚴 Cycling</div>
                        <div className={styles.category}>🏊 Swimming</div>
                    </div>
                </section>

                {/* Schedule */}
                <section className={styles.schedule}>
                    <div className={styles.scheduleCard}>
                        <h2>Today's Classes</h2>

                        <ul>
                            <li>🏋️ Strength Training - 8:00 AM</li>
                            <li>🤸 Yoga - 10:00 AM</li>
                            <li>🥊 Boxing - 5:00 PM</li>
                            <li>🏃 Cardio Blast - 7:00 PM</li>
                        </ul>
                    </div>

                    <div className={styles.scheduleCard}>
                        <h2>Fitness Tips</h2>

                        <ul>
                            <li>✅ Drink 3L Water Daily</li>
                            <li>✅ Sleep 8 Hours</li>
                            <li>✅ Protein After Workout</li>
                            <li>✅ Stretch Before Exercise</li>
                        </ul>
                    </div>
                </section>

                <ToastContainer />
            </main>
        </div>
    );
};

export default Home;