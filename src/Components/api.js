const BASE_URL = "https://danny-superhearty-elida.ngrok-free.dev";

export const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem("token");

  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "69420",

        ...(token && {
          Authorization: `Bearer ${token}`,
        }),

        ...options.headers,
      },
    });

    // =========================
    // 401 Unauthorized
    // =========================
    if (res.status === 401) {
      console.error("Unauthorized - login again");
      localStorage.removeItem("token");
      window.location.href = "/signin";
      return;
    }

    // =========================
    // حاول تقرأ الرد بشكل آمن
    // =========================
    const text = await res.text();

    let data;
    try {
      data = text ? JSON.parse(text) : null;
    } catch (err) {
      console.error("Response is not JSON:", text, err);
      throw new Error("Invalid JSON response from server");
    }

    if (!res.ok) {
      throw new Error(data?.message || "Request failed");
    }

    return data;
  } catch (error) {
    console.error("API Error:", error.message);
    throw error;
  }
};

export default BASE_URL;
