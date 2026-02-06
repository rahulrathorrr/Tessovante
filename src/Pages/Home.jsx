import React from 'react'
import Hero from '../Components/Hero'
import MissionApproach from '../Components/MissionApproach'
import AboutUs from '../Components/AboutUs'
import WhatWeCreate from '../Components/WhatWeCreate'
import Products from '../Components/Products'
import Capabilities from '../Components/Capabilities'
import Technology from '../Components/Technology'
import CTA from '../Components/CTA'
// import { Cat } from 'lucide-react'

const Home = () => {
  return (
    <div>
        <Hero/>
        <MissionApproach/>
        <AboutUs/>
        <WhatWeCreate/>
        <Products/>
        <Capabilities/>
        <Technology/>
        <CTA/>
    </div>
  )
}

export default Home