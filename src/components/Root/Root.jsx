import { Outlet } from "react-router";
import Header from "../header/Header";
function Root() {
  return (
    <div>
      <Header />
      <Outlet />
    </div>
  );
}

export default Root;
