import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Dashboard from "../pages/Dashboard";
import Calendar from "../pages/Calendar";
import Settings from "../pages/Settings";
import NotFound from "../pages/NotFound";


export const router = createBrowserRouter([
{
path: "/",
element: <App />,
children: [
{ index: true, element: <Dashboard /> },
{ path: "calendar", element: <Calendar /> },
{ path: "settings", element: <Settings /> },
{ path: "*", element: <NotFound /> },
],
},
]);