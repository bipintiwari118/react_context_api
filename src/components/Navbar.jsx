import { useContext } from "react";
import Nav2 from "./Nav2";
import ThemeDataContext from "../context/ThemeContext";

const Navbar = () => {
  const [theme] = useContext(ThemeDataContext);
  console.log(theme);
  return (
    <div className="nav">
      <h1>Bipin</h1>
      <Nav2 />
    </div>
  );
};

export default Navbar;
