import { Outlet } from "react-router-dom";
import { Sidebar } from "../SideBar/SideBar";
import Navbar from "./NavBar";

export default function Main() {
  return (
    <div className="">
      {/* Sidebar Section */}
     <Navbar/>

      {/* Main Content Section */}
      <div className="">
        <Outlet />
      </div>
    </div>
  );
}
