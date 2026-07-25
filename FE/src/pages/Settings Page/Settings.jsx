import { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import "./Settings.css";

const Settings = () => {

    const [theme, setTheme] = useState(
        localStorage.getItem("theme") || "light"
    );

    useEffect(() => {

        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);

    }, [theme]);

    return (

        <Layout>

            <div className="settings-page">

                <h1>Settings</h1>

                {/* Theme */}

                <div className="settings-card">

                    <h2>🎨 Appearance</h2>

                    <div className="theme-options">

                        <button
                            className={theme === "light" ? "active" : ""}
                            onClick={() => setTheme("light")}
                        >
                            ☀️ Light
                        </button>

                        <button
                            className={theme === "dark" ? "active" : ""}
                            onClick={() => setTheme("dark")}
                        >
                            🌙 Dark
                        </button>

                    </div>

                </div>

                {/* Plan */}

                <div className="settings-card">

                    <h2>💳 Membership Plan</h2>

                    <h3>Premium Plan</h3>

                    <ul>
                        <li>Unlimited Members</li>
                        <li>Workout Management</li>
                        <li>Analytics Dashboard</li>
                        <li>Attendance Tracking</li>
                    </ul>

                    <button>Upgrade Plan</button>

                </div>

                {/* Billing */}

                <div className="settings-card">

                    <h2>💰 Billing</h2>

                    <p><strong>Current Plan:</strong> Premium</p>
                    <p><strong>Status:</strong> Active</p>
                    <p><strong>Next Billing:</strong> July 30, 2026</p>

                    <button>View Billing</button>

                </div>

                {/* Preferences */}

                <div className="settings-card">

                    <h2>🔔 Preferences</h2>

                    <label>
                        <input type="checkbox" defaultChecked />
                        Email Notifications
                    </label>

                    <label>
                        <input type="checkbox" defaultChecked />
                        Workout Reminders
                    </label>

                    <label>
                        <input type="checkbox" />
                        SMS Notifications
                    </label>

                </div>

            </div>

        </Layout>

    );
};

export default Settings;