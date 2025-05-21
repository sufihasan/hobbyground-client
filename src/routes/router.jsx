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
                Component: CreateGroup
            },
            {
                path: 'groups',
                loader: () => fetch('http://localhost:3000/groups'),
                Component: Groups
            },
            {
                path: '/myGroups',
                loader: () => fetch('http://localhost:3000/groups'),
                Component: MyGroup
            },
            {
                path: '/updateGroup/:id',
                loader: ({ params }) => fetch(`http://localhost:3000/groups/${params.id}`),
                Component: UpdateGroup
            },
            {
                path: '/group/:id',
                loader: ({ params }) => fetch(`http://localhost:3000/groups/${params.id}`),
                Component: GroupDetails
            }
        ]
    },
]);

export default router;