import { useParams } from 'react-router-dom';
import { db } from '../../firebase';
import { useState, useEffect } from 'react';
import { doc, deleteDoc, collection, query, where, getDocs } from "firebase/firestore";

function EmployeeDetails() {
    const { EmpName } = useParams();
    const [employeeData, setEmployeeData] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                // 1. Fetch Employee Info
                const qInfo = query(collection(db, "Employee_info"), where("Emp_Name", "==", EmpName));
                const snapInfo = await getDocs(qInfo);
                if (!snapInfo.empty) {
                    setEmployeeData(snapInfo.docs[0].data());
                }

                // 2. Fetch Comp Off History
                const qHist = query(collection(db, "CompOffEntries"), where("Emp_Name", "==", EmpName));
                const snapHist = await getDocs(qHist);
                setHistory(snapHist.docs.map(doc => ({ id: doc.id, ...doc.data() })));
            } catch (err) {
                console.error("Firebase Error:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [EmpName]);

    const handleDelete = async (docId) => {
        const isConfirmed = window.confirm("Are you sure you want to delete this record?");
        
        if (isConfirmed) {
            try {
                // Delete from Firestore
                await deleteDoc(doc(db, "CompOffEntries", docId));
                
                // Update local state: The UI and counter will update automatically
                setHistory(prevHistory => prevHistory.filter(item => item.id !== docId));
                
                alert("Record deleted successfully!");
            } catch (error) {
                console.error("Error deleting document: ", error);
                alert("Failed to delete record.");
            }
        }
    };

    if (loading) return <h2>Loading employee data...</h2>;
    if (!employeeData) return <h2>No profile found for "{EmpName}".</h2>;

    return (
        <div style={{ padding: "20px" }}>
            <h2>Profile: {EmpName}</h2>
            <div style={{ background: "#eee", padding: "10px", borderRadius: "5px", marginBottom: "20px" }}>
                <p><strong>ID:</strong> {employeeData.Emp_id}</p>
                <p><strong>PS No:</strong> {employeeData.Emp_PS_no}</p>
            </div>
            
            {/* Header with Title and Dynamic Counter */}
            <div style={{ 
                display: "flex", 
                justifyContent: "space-between", 
                alignItems: "center", 
                marginBottom: "10px" 
            }}>
                <h3 style={{ margin: 0 }}>Comp Off Logs</h3>
                <div style={{ 
                    background: "#007bff", 
                    color: "white", 
                    padding: "5px 15px", 
                    borderRadius: "20px",
                    fontWeight: "bold"
                }}>
                    Total Count: {history.length}
                </div>
            </div>

            <table border="1" width="100%" cellPadding="10" style={{ borderCollapse: "collapse" }}>
                <thead>
                    <tr style={{ background: "#ddd" }}>
                        <th>Type</th>
                        <th>Date</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {history.length > 0 ? history.map(h => (
                        <tr key={h.id}>
                            <td>{h.type.replace(/_/g, ' ')}</td>
                            <td>{h.date}</td>
                            <td style={{ textAlign: "center" }}>
                                <button 
                                    onClick={() => handleDelete(h.id)}
                                    style={{ 
                                        backgroundColor: "#ff4d4d", 
                                        color: "white", 
                                        border: "none", 
                                        padding: "5px 10px", 
                                        cursor: "pointer",
                                        borderRadius: "4px"
                                    }}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    )) : (
                        <tr><td colSpan="3" style={{ textAlign: "center" }}>No comp-offs recorded.</td></tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default EmployeeDetails;
