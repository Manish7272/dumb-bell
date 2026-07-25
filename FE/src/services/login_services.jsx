const BASE_URL = "http://localhost:3200/auth";

export const loginUser = async (loginInfo) => {

    const response = await fetch(`${BASE_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginInfo),
    });
    return await response.json()
};


export const signupUser = async (signupInfo) => {
    const response = await fetch(`${BASE_URL}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signupInfo),
    });
    return await response.json();
};