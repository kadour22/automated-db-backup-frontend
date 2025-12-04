import axios from "axios";

// Detect the tenant from the subdomain
const hostname = window.location.hostname; 
// Example: bmw.localhost → tenant = "bmw"
const tenant = hostname.split(".")[0];

// Build base URL dynamically
const BASE_URL = `http://${tenant}.localhost:8000/backups/`;

export const backup_list = async () => {
  const response = await axios.get(`${BASE_URL}backups/`);
  return response.data;
};
