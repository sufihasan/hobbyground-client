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
import ErrorPage from "../pages/ErrorPage";
import Loading from "../pages/Loading";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Root></Root>,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                index: true,
                loader: () => fetch('https://assign10-b-ele-server.vercel.app/groupsH/latest'),
                hydrateFallbackElement: <Loading></Loading>,
                Component: Home
            },

            {
                path: 'createGroup',
                element: <PrivateRoutes><CreateGroup></CreateGroup></PrivateRoutes>
            },
            {
                path: 'groups',
                loader: () => fetch('https://assign10-b-ele-server.vercel.app/groups'),
                hydrateFallbackElement: <Loading></Loading>,
                Component: Groups
            },
            {
                path: '/myGroups',
                loader: () => fetch('https://assign10-b-ele-server.vercel.app/groups'),
                hydrateFallbackElement: <Loading></Loading>,
                element: <PrivateRoutes><MyGroup></MyGroup></PrivateRoutes>
            },
            {
                path: '/updateGroup/:id',
                loader: ({ params }) => fetch(`https://assign10-b-ele-server.vercel.app/groups/${params.id}`),
                element: <PrivateRoutes><UpdateGroup></UpdateGroup></PrivateRoutes>
            },
            {
                path: '/group/:id',
                loader: ({ params }) => fetch(`https://assign10-b-ele-server.vercel.app/groups/${params.id}`),
                hydrateFallbackElement: <Loading></Loading>,
                element: <PrivateRoutes><GroupDetails></GroupDetails></PrivateRoutes>

            }
        ]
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
        path: '*',
        element: <ErrorPage></ErrorPage>
    }
]);

export default router;