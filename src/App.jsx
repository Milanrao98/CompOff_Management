import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/navbar/Navbar.jsx'
import EmployeeSearch from './components/EmployeeSeacrh.jsx/employeeseacrh.jsx'
import Home from './components/HomePage/Home.jsx'
import EmployeeDetails from './components/Employeedetails/Employeedetails.jsx'
import AddEmployeeData from './components/AddEmployeeData/AddEmployeeData.jsx'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Navbar />}>
          {/* Index route makes Home the default page */}
          <Route index element={<Home />} />
          <Route path='Home' element={<Home />} />
          <Route path='AddData' element={<AddEmployeeData />} />
          <Route path='EmpSeacrh' element={<EmployeeSearch />} />
          {/* Ensure this spelling matches your navigate() call exactly */}
          <Route path='EmpSeacrh/:EmpName' element={<EmployeeDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;