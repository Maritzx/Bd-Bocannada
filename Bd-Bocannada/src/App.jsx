import { Outlet } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Sidebar from "./components/layout/Sidebar";
import Container from "./components/layout/Container";


export default function App(){
return (
<div className="app">
<Navbar />
<div className="app-body">
<Sidebar />
<Container>
<Outlet />
</Container>
</div>
</div>
);
}