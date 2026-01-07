import { NavLink } from "react-router-dom";

export const Header = () => {
  return (
    <header>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/fetchold">FetchOld</NavLink>
      <NavLink to="/fetchrq">FetchRq</NavLink>
      <NavLink to="/infinite">Infinite SCR</NavLink>
    </header>
  );
};
