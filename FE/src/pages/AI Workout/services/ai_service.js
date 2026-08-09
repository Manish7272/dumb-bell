import axios from "axios";

const API = axios.create({
    baseURL: "http://127.0.0.1:8000",
});

export const processWorkoutFrame = async (image, exercise = "pushup") => {

    const response = await API.post("/workout/process", {
        image,
        exercise
    });

    return response.data;
};