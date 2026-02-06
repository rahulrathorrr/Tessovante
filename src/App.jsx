import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import About from './Pages/About'
import WhatWeBuild from './Pages/WhatWeBuild'
import Products from './Pages/Products'
import Capabilities from './Pages/Capabilities'
import Stack from './Pages/Stack'
import Contact from './Pages/Contact'
import PrivacyPolicy from './Pages/PrivacyPolicy'
import TermsConditions from './Pages/TermsConditions'
import RefundPolicy from './Pages/RefundPolicy'

const App = () => {

  const router=createBrowserRouter([
    {
      path:'/',
      element:<AppLayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
          path:"/",
          element:<Home/>
        },
        {
          path:"/about",
          element:<About/>
        },
        {
          path:"/whatwebuild",
          element:<WhatWeBuild/>
        },
        {
          path:"/products",
          element:<Products/>
        },
        {
          path:"/capabilities",
          element:<Capabilities/>
        },
        {
          path:"/stack",
          element:<Stack/>
        },
        {
          path:"/contact",
          element:<Contact/>
        },
        {
          path:"/privacy-policy",
          element:<PrivacyPolicy/>
        },
         {
          path:"/terms-conditions",
          element:<TermsConditions/>
        },
         {
          path:"/refund",
          element:<RefundPolicy/>
        },
      ]
    }
    
  ])
  
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App