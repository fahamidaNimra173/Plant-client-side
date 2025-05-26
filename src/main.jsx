import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Root from './Root/Root.jsx';
import Home from './components/Home.jsx';
import Login from './components/Login.jsx';
import Register from './components/Register.jsx';
import AddPlant from './components/AddPlant.jsx';
import MyPlant from './components/MyPlant.jsx';
import AuthProvider from './AuthProvider.jsx';
import { ToastContainer } from 'react-toastify';
import ViewDetails from './components/ViewDetails.jsx';
import UpdatePlant from './components/UpdatePlant.jsx';
import PrivateRoute from './Routes/PrivateRoute.jsx';
import AllPlants from './components/AllPlants.jsx';
import ErrorPath from './ErrorPath.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    children:[
      {
        index:true,
        loader:()=> fetch('https://plant-app-server.vercel.app/plants'),
        Component:Home
      },
      {
          path:'addPlant',
          element:<PrivateRoute><AddPlant></AddPlant></PrivateRoute>
      },
      {
          path:'myPlant',
          element:<PrivateRoute><MyPlant></MyPlant></PrivateRoute>
      },
      {
        path:'login',
        Component:Login
      }
      ,
      {
        path:'register',
        Component:Register
      }
      ,
      {
        path:'allPlant',
        loader:()=> fetch('https://plant-app-server.vercel.app/plants'),
        Component:AllPlants
      },
      {
        path:'viewDetails/:id',
     
         element:<PrivateRoute><ViewDetails></ViewDetails></PrivateRoute>
      },
      {
        path:'update/:id',
        loader:({params})=> fetch(`https://plant-app-server.vercel.app/plants/${params.id}`),
        Component:UpdatePlant
      },
      {
        path:'*',
      element:<ErrorPath></ErrorPath>
      }
       
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
     <ToastContainer />
  </StrictMode>,
)
