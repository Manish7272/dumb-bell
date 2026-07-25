import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { handleSuccess } from "./utils";
import styles from "./Sidebar.module.css";

import {
    Dumbbell,
    LayoutDashboard,
    Users,
    CalendarDays,
    BarChart3,
    UserCircle,
    Settings,
    LogOut,
} from "lucide-react";

const menuItems = [
    {
        id: 1,
        title: "Dashboard",
        path: "/home",
        icon: <LayoutDashboard size={20} />,
    },
    {
        id: 2,
        title: "Members",
        path: "/dashboard",
        icon: <Users size={20} />,
    },
    {
        id: 3,
        title: "Join Workout",
        path: "/join_workout",
        icon: <Dumbbell size={20} />,
    },
    {
        id: 4,
        title: "Schedule",
        path: "/schedule",
        icon: <CalendarDays size={20} />,
    },
    {
        id: 5,
        title: "Analytics",
        path: "/analytics_dashboard",
        icon: <BarChart3 size={20} />,
    },
    {
        id: 6,
        title: "Profile",
        path: "/user_profile",
        icon: <UserCircle size={20} />,
    },
    {
        id: 7,
        title: "Settings",
        path: "/settings",
        icon: <Settings size={20} />,
    },
];

const Sidebar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("loggedInUser");

        handleSuccess("User Logged Out");

        setTimeout(() => {
            navigate("/login");
        }, 1000);
    };

    return (
        <aside className={styles.sidebar}>
            {/* Logo */}

            <div className={styles.logo}>
                <Dumbbell size={34} />
                <div>
                    <h2>FITZONE</h2>
                    <span>Gym Management</span>
                </div>
            </div>

            {/* Navigation */}

            <nav className={styles.nav}>
                {menuItems.map((item) => (
                    <NavLink
                        key={item.id}
                        to={item.path}
                        className={({ isActive }) =>
                            `${styles.link} ${isActive ? styles.active : ""}`
                        }
                    >
                        {item.icon}
                        <span>{item.title}</span>
                    </NavLink>
                ))}
            </nav>

            {/* Logout */}

            <button className={styles.logoutButton} onClick={handleLogout}>
                <LogOut size={18} />
                Logout
            </button>
        </aside>
    );
};

export default Sidebar;