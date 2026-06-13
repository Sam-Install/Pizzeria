import React from 'react'
import Hero from '../Components/Hero'
import Xstics from '../Components/Xstics'
import TopSellers from '../Components/TopSellers'
import Banner from '../Components/Banner'

const Home = () => {
  return (
    <div>
        <Hero/>
        <Xstics/>
        <TopSellers/>
        <Banner/>
    </div>
  )
}

export default Home