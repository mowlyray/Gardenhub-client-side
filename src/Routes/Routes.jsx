import React from 'react';
import {
  createBrowserRouter,

} from "react-router";


import MainLayouts from '../layouts/MainLayouts';
import ErrorPage from '../pages/ErrorPage';
import Home from '../pages/Home';
import ExploreGardeners from '../pages/ExploreGardeners';
import BrowseTips from '../pages/BrowseTips';
import ShareGardenTips from '../pages/ShareGardenTips';
import MyTips from '../pages/MyTips';
import TipDetails from '../pages/TipDetails';
import UpdateTip from '../pages/UpdateTip';
import AuthLayout from '../layouts/AuthLayout';
import Login from '../pages/Login';
import Register from '../pages/Register';
import PrivateRoute from '../provider/PrivateRoute';


export const router = createBrowserRouter([
  {
    path: "/",
    Component:MainLayouts,
    errorElement:<ErrorPage></ErrorPage>,
    children:[
        {
            index:true,
            path:"/",
            Component:Home,
        },
        {
            path: '/exploregardeners',
            element:<ExploreGardeners></ExploreGardeners>
        },
        {
            path: '/browsetips',
            element:<BrowseTips></BrowseTips>
        },
         {
            path: '/sharegardentips',
            element:<PrivateRoute><ShareGardenTips></ShareGardenTips></PrivateRoute>
        },
        {
            path: '/tips/:id',
            element:<PrivateRoute><TipDetails></TipDetails></PrivateRoute>
        },
        {
            path: '/mytips',
            element:<PrivateRoute><MyTips></MyTips></PrivateRoute>
        },
        {
            path: '/update-tip/:id',
            element:<PrivateRoute><UpdateTip></UpdateTip></PrivateRoute>
        },
    ]
  },
  {
    path: '/auth',
    element:<AuthLayout></AuthLayout>,
    children: [
      {
        path:'/auth/login',
        element:<Login></Login>,
      },
      {
        path:'/auth/register',
        element:<Register></Register>,
      },
    ]
  },
  
]);