import { Outlet } from "react-router-dom";
import Topbar from "../component/Topbar";

export default function Home() {
  return(
    <>    
    <Topbar />
    <Outlet />
    </>
  )
}
 