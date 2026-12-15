import { Outlet } from "react-router-dom";
import {UtilityBar} from "./UtilityBar";
import {SocialSidebar} from "./SocialSidebar";
import {Navbar} from "./Navbar";

export default function Layout() {
  return (
    <>
      <UtilityBar />
      <SocialSidebar />
      <Navbar />
      
      
      <main>
        <Outlet /> 
      </main>
    </>
  );
}