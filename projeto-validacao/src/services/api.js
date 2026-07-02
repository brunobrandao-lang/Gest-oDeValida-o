import axios from "axios"
// Import the axios library for making HTTP requests

// Create an axios instance with custom configuration
const api = axios.create({
    // Set the base URL for all API requests
    baseURL: "http://localhost:8080",
    // Set request timeout to 5 seconds
    timeout: 5000
})
// Exporta a instância do axios para ser utilizada em outros módulos

export default api;