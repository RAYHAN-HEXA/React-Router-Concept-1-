import { Component, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import App from './App';
import Room from './components/Room/Room';
import Mobiles from './components/Mobiles/Mobiles';
import Root from './components/Root/Root';
import Laptops from './components/Laptops/Laptops';




const router = createBrowserRouter([
  {
    path: '/',
Component : Root,
    children: [
      { index: true,Component:Room},
      {path : 'mobiles', Component:Mobiles},
      {
        path : 'laptops', Component: Laptops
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
