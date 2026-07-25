const API_BASE_URL = "http://localhost:3200";

/**
 * Fetches the products list from the backend.
 * Retrieves the authorization token from localStorage.
 */
export const getProducts = async () => {
    const token = localStorage.getItem("token");
    
    const response = await fetch(`${API_BASE_URL}/products`, {
        method: "GET",
        headers: {
            "authorization": token,
            "Content-Type": "application/json"
        }
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
};