import React from 'react'
import Hero from './Hero'
import Textdet from './Textdet'
import TrustSection from './TrustSection'
import CategoryGrid from './CategoryGrid'
import FinalCTA from './FinalCTA'
import Testimonials from './Testimonials'

const Home = () => {
    return (
        <div>
            <Hero />
            <Textdet />
            <TrustSection />
        
            <CategoryGrid />
            <FinalCTA />
            <Testimonials />
        </div>
    )
}

export default Home