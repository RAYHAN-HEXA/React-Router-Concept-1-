import { Component, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import App from './App';
import Room from './components/Room/Room';
import Mobiles from './components/Mobiles/Mobiles';
import Root from './components/Root/Root';
import Laptops from './components/Laptops/Laptops';
import Users from './components/Users/Users';
import Users2 from './components/Users2/Users2';
import UserDetails from './components/UserDetails/UserDetails';

const usersPromise = fetch ('https://jsonplaceholder.typicode.com/users').then (res => res.json());


const router = createBrowserRouter([
  {
    path: '/',
Component : Root,
    children: [
      { index: true,Component:Room},
      {path : 'mobiles', Component:Mobiles},
      {
        path : 'laptops', Component: Laptops
      },
    {
      path : 'users',
      loader : () => fetch('https://jsonplaceholder.typicode.com/users'),
       Component : Users
    },
    {
      path :'users2',
      element : <Suspense fallback = {<span>Loading........</span>} >
<Users2   usersPromise ={usersPromise}  ></Users2>
      </Suspense>
    },
  {
    path : 'users/:userId',
    loader : ({params}) =>{
      console.log('params inside the leader',params.userId);
      fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`)},
    Component: UserDetails
    }
    ],

  },
  {
    path: '/about',
    element: <div>About Me</div>,
  },
  {
    path: '/blogs',
    element: <div>All my Blogs here</div>,
  },
  {
    path: '/app',
    element: <App />,
  },
  {
    path: '/app2',
    element: <App />,
  },
  
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
