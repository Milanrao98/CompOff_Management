import { Link, Outlet } from 'react-router-dom';

function Navbar() {
  return (
    <>
      <nav style={{ backgroundColor: "#adff2f", padding: "15px", display: "flex", justifyContent: "space-around" }}>
        <Link to="/Home">Home</Link>
        <Link to="/AddData">Add Comp off Data</Link>
        <Link to="/EmpSeacrh">Comp Off Details</Link>
      </nav>
      {/* This component is REQUIRED for nested routes to work */}
      <div style={{ padding: "20px" }}>
        <Outlet />
      </div>
    </>
  );
}

export default Navbar;