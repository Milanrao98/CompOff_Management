import { useState } from "react"
import { db } from "/src/firebase.js"; 
import { collection, query, where, getDocs } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function EmployeeSearch() {
    const [input, setInputData] = useState("")
    const navigate = useNavigate()

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!input) return;
        const normalizedInput = input.charAt(0).toUpperCase() + input.slice(1).toLowerCase();
        const employeequery = query(collection(db, "Employee_info"), where("Emp_Name", "==", normalizedInput));
        const querysnapshot = await getDocs(employeequery);
        
        if (querysnapshot.empty) {
            alert("Employee not found in database!");
        } else {
            // Must match the Route path in App.jsx exactly
            navigate(`/EmpSeacrh/${normalizedInput}`);
        }
    };

    return (
        <form onSubmit={handleSearch}>
            <h3>Please enter your Name:</h3>
            <input 
                type="text"
                onChange={(e) => setInputData(e.target.value)} 
                placeholder="Ex: Milan Rao"
                style={{ padding: "8px", width: "250px" }}
            />
            <input type="submit" value="Search" style={{ marginLeft: "10px", padding: "8px" }} />
        </form>
    );
}

export default EmployeeSearch;
