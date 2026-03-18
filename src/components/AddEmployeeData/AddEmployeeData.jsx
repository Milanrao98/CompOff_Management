import { useState } from "react";
import { db } from "/src/firebase.js";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

function AddEmployeeData() {
  const [inputSearch, setInputSearch] = useState("");
  
  // 1. State for all three categories
  const [isHoliday, setIsHoliday] = useState(false);
  const [isMoreDays, setIsMoreDays] = useState(false);
  const [isCoverage, setIsCoverage] = useState(false);

  const [holidayDate, setHolidayDate] = useState("");
  const [moreDaysDate, setMoreDaysDate] = useState("");
  const [coverageDate, setCoverageDate] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!inputSearch.trim()) {
      alert("Please enter an Employee Name.");
      return;
    }

    // 2. Build the list of items to save based on selections
    const toSave = [];
    if (isHoliday && holidayDate) {
      toSave.push({ type: "Cisco_Holiday", date: holidayDate });
    }
    if (isMoreDays && moreDaysDate) {
      toSave.push({ type: "More_than_5_Days", date: moreDaysDate });
    }
    if (isCoverage && coverageDate) {
      toSave.push({ type: "Additional_Coverage", date: coverageDate });
    }

    if (toSave.length === 0) {
      alert("Please select at least one category and a date.");
      return;
    }

    try {
      const colRef = collection(db, "CompOffEntries");

      // 3. Save each selected entry individually
      await Promise.all(
        toSave.map((item) =>
          addDoc(colRef, {
            Emp_Name: inputSearch.trim(),
            type: item.type,
            date: item.date,
            submittedAt: serverTimestamp() 
          })
        )
      );

      alert(`Success! Comp Off details for ${inputSearch} have been saved.`);
      
      // 4. Clear form after successful save
      setInputSearch("");
      setIsHoliday(false); setIsMoreDays(false); setIsCoverage(false);
      setHolidayDate(""); setMoreDaysDate(""); setCoverageDate("");

    } catch (err) {
      console.error("Firebase Error:", err);
      alert("Failed to save: " + err.message);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <form onSubmit={submitHandler}>
        <label><strong>Enter Emp Name:</strong></label><br />
        <input 
          type="text" 
          value={inputSearch} 
          onChange={(e) => setInputSearch(e.target.value)} 
          style={{ width: "300px", padding: "5px", margin: "10px 0" }}
        /><br />

        {/* Cisco Holiday Field */}
        <div style={{ margin: "10px 0" }}>
          <label>Cisco Holiday </label>
          <input type="checkbox" checked={isHoliday} onChange={(e) => setIsHoliday(e.target.checked)} />
          {isHoliday && <input type="date" value={holidayDate} onChange={(e) => setHolidayDate(e.target.value)} style={{ marginLeft: "10px" }}/>}
        </div>

        {/* More than 5 Days Field */}
        <div style={{ margin: "10px 0" }}>
          <label>More than 5 Days </label>
          <input type="checkbox" checked={isMoreDays} onChange={(e) => setIsMoreDays(e.target.checked)} />
          {isMoreDays && <input type="date" value={moreDaysDate} onChange={(e) => setMoreDaysDate(e.target.value)} style={{ marginLeft: "10px" }}/>}
        </div>

        {/* Additional Coverage Field */}
        <div style={{ margin: "10px 0" }}>
          <label>Additional Coverage </label>
          <input type="checkbox" checked={isCoverage} onChange={(e) => setIsCoverage(e.target.checked)} />
          {isCoverage && <input type="date" value={coverageDate} onChange={(e) => setCoverageDate(e.target.value)} style={{ marginLeft: "10px" }}/>}
        </div>

        <button type="submit" style={{ padding: "10px 20px", backgroundColor: "#4CAF50", color: "white", border: "none", cursor: "pointer", marginTop: "10px" }}>
          Submit Data
        </button>
      </form>
    </div>
  );
}

export default AddEmployeeData;
