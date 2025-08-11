import { Navigate } from "react-router-dom";
import Activity from "../components/home/Activity";
import Collections from "../components/home/Collections";
import Knowledge from "../components/home/Knowledge";
import Settings from "../components/home/Settings";
import Home from "../pages/home";
import { Login } from "../pages/Login";
import { Register } from "../pages/Register";
import KnowledgeDetail from "../pages/knowledge/[id]";

const routes = [
  {
    path: "/",
    element: <div>index</div>,
  },
  {
    path: "login",
    element: <Login />,
  },
  {
    path: "register",
    element: <Register />,
  },
  {
    path: "update_password",
    // element: <UpdatePassword />,
  },
  {
    path: "knowledge/:id",
    element: <KnowledgeDetail />,
  },
  {
    path: "home",
    element: <Home />,
    children: [
      {
        index: true,
        element: <Navigate to="/home/knowledge" replace />,
      },
      {
        index: true,
        path: "knowledge",
        element: <Knowledge />,
      },
      {
        path: "activity",
        element: <Activity />,
      },
      {
        path: "collections",
        element: <Collections />,
      },
      {
        path: "settings",
        element: <Settings />,
      }
    ]
  }
];

export default routes;