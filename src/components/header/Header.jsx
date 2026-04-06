import { NavLink } from "react-router";

function Header() {
  return (
    <nav>
      <NavLink to={"/"}>Home</NavLink>
      <NavLink to={"/about"}>About</NavLink>
      <NavLink to={"/skills"}>Skills</NavLink>
      <NavLink to={"/users"}>Users</NavLink>
      <NavLink to={"/users2"}>Users2</NavLink>
    </nav>
  );
}

export default Header;
