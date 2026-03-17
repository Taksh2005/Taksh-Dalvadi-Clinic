import React from "react";
import { AuthProvider, useAuth } from "./authContext";
import { useNavigate } from "react-router-dom";
const Navbar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
    return (
      <div
        className="bg-secondary d-flex "
        style={{ height: "8vh", position: "absolute", width: "100%" }}
      >
        <button onClick={logout} className="btn btn-danger">
          Log Out
        </button>
        <button onClick={()=>{navigate('/users')}}>Users</button>
        <button onClick={()=>{navigate('/add-user')}}>Add User</button>
      </div>
    );
};

export default Navbar;
