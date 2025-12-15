import React from 'react'
import Hero from '../components/Hero'
import BestSeller from '../components/BestSeller'
import OurPolicy from '../components/OurPolicy'

import Products from './Products'
function Home() {
  return (
    <div>
     <Hero></Hero>

     <BestSeller/>
     <OurPolicy/>

    </div>
  )
}

export default Home
