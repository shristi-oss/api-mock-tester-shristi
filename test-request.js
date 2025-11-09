// test-request.js
import fetch from "node-fetch";

const runTest = async () => {
  try {
    const response = await fetch("http://localhost:3000/api/test"); // <-- GET request
    const data = await response.json();
    console.log("✅ Response:", data);
  } catch (error) {
    console.error("❌ Error:", error);
  }
};

runTest();
