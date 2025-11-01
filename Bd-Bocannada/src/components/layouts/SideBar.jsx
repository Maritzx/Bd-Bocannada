import { NavLink } from "react-router-dom";


export default function SideBar(){
return (
<aside className="sidebar">
<NavLink to="/">Resumen</NavLink>
<NavLink to="/calendar">Calendario</NavLink>
<NavLink to="/settings">Ajustes</NavLink>
</aside>
);
}