import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";
import styles from "./User_profile.module.css";

const InsuranceForm = () => {
    const [formData, setFormData] = useState({
        age: "",
        weight: "",
        height: "",
        income_lpa: "",
        smoker: false,
        city: "",
        occupation: "private_job",
    });

    const [result, setResult] = useState("");
    const [loading, setLoading] = useState(false);

    const occupations = [
        "private_job",
        "government_job",
        "business_owner",
        "student",
        "freelancer",
        "retired",
        "unemployed",
    ];

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData({
        ...formData,
        [name]: type === "checkbox" ? checked : value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setResult("");

        try {
        const response = await fetch("http://127.0.0.1:8000/predict", {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            },
            body: JSON.stringify({
            age: Number(formData.age),
            weight: Number(formData.weight),
            height: Number(formData.height),
            income_lpa: Number(formData.income_lpa),
            smoker: formData.smoker,
            city: formData.city,
            occupation: formData.occupation,
            }),
        });

        const data = await response.json();

        if (response.ok) {
            setResult(data.predicted_category);
        } else {
            alert(JSON.stringify(data));
        }
        } catch (error) {
        console.error(error);
        alert("Cannot connect to FastAPI server.");
        }

        setLoading(false);
    };

    return (
        <div className={styles.userProfile}>
    <Sidebar />

    <div className={styles.mainContent}>

        <div className={styles.formCard}>

            <div className={styles.cardHeader}>
                <h2>Insurance Premium Prediction</h2>
                <p>Fill in your details to predict your premium category.</p>
            </div>

            <form onSubmit={handleSubmit}>

                <div className={styles.inputGroup}>
                    <label>Age</label>
                    <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label>Weight (kg)</label>
                    <input
                        type="number"
                        step="0.1"
                        name="weight"
                        value={formData.weight}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label>Height (cm)</label>
                    <input
                        type="number"
                        step="0.1"
                        name="height"
                        value={formData.height}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label>Income (LPA)</label>
                    <input
                        type="number"
                        step="0.1"
                        name="income_lpa"
                        value={formData.income_lpa}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label>City</label>
                    <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="Jaipur"
                        required
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label>Occupation</label>

                    <select
                        name="occupation"
                        value={formData.occupation}
                        onChange={handleChange}
                    >
                        {occupations.map((item) => (
                            <option key={item} value={item}>
                                {item.replace("_", " ")}
                            </option>
                        ))}
                    </select>
                </div>

                <div className={styles.checkboxGroup}>
                    <input
                        type="checkbox"
                        name="smoker"
                        checked={formData.smoker}
                        onChange={handleChange}
                    />

                    <label>Smoker</label>
                </div>

                <button className={styles.submitBtn}>
                    {loading ? "Predicting..." : "Predict Premium"}
                </button>

            </form>

            {result && (
                <div className={styles.resultCard}>
                    <h4>Prediction Result</h4>
                    <span>{result}</span>
                </div>
            )}

        </div>

    </div>
</div>
    );
};

export default InsuranceForm;