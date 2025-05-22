import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import Root from "../layouts/Root";
import Login from "../pages/Login";
import Register from "../pages/Register";
import CreateGroup from "../pages/CreateGroup";
import Groups from "../pages/Groups";
import MyGroup from "../pages/MyGroup";
import UpdateGroup from "../pages/UpdateGroup";
import { FaEarListen } from "react-icons/fa6";
import GroupDetails from "../pages/GroupDetails";
import PrivateRoutes from "./PrivateRoutes";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Root></Root>,
        children: [
            {
                index: true,
                loader: () => fetch('http://localhost:3000/groupsH/latest'),
                Component: Home
            },
            {
                path: 'login',
                Component: Login
            },
            {
                path: 'register',
                Component: Register
            },
            {
                path: 'createGroup',
                element: <PrivateRoutes><CreateGroup></CreateGroup></PrivateRoutes>
            },
            {
                path: 'groups',
                loader: () => fetch('http://localhost:3000/groups'),
                Component: Groups
            },
            {
                path: '/myGroups',
                loader: () => fetch('http://localhost:3000/groups'),
                element: <PrivateRoutes><MyGroup></MyGroup></PrivateRoutes>
            },
            {
                path: '/updateGroup/:id',
                loader: ({ params }) => fetch(`http://localhost:3000/groups/${params.id}`),
                element: <PrivateRoutes><UpdateGroup></UpdateGroup></PrivateRoutes>
            },
            {
                path: '/group/:id',
                loader: ({ params }) => fetch(`http://localhost:3000/groups/${params.id}`),
                element: <PrivateRoutes><GroupDetails></GroupDetails></PrivateRoutes>

            }
        ]
    },
]);

export default router;