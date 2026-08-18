// src/services/api.js
// Backend Integration Bridge - Backend wale dost ke liye!

// 1. Dual-Coding Search API
export const searchTerminology = async (searchQuery) => {
  try {
    // TODO (Backend): Apna API endpoint yahan lagao
    // Example: const response = await axios.get(`http://localhost:8000/api/map?q=${searchQuery}`)
    // return response.data
    
    console.log(`[Frontend] Search trigger hua: ${searchQuery}`);
    return null; // Jab API lag jaye toh isko hata dena
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
}

// 2. Patient Save API
export const saveNewPatient = async (patientData) => {
  try {
    // TODO (Backend): Apna POST request yahan lagao
    // Example: const response = await axios.post(`http://localhost:8000/api/patients`, patientData)
    // return response.data
    
    console.log("[Frontend] Patient Data bheja gaya:", patientData);
    return { success: true }; 
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
}