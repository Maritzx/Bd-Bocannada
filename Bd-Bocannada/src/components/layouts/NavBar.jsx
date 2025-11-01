import { Link, NavLink } from "react-router-dom";


export default function NavBar(){
return (
<header className="navbar">
<Link to="/" className="logo">Bd‑Bocannada</Link>
<nav>
<NavLink to="/">Dashboard</NavLink>
<NavLink to="/calendar">Calendario</NavLink>
<NavLink to="/settings">Ajustes</NavLink>
</nav>
</header>
);
}