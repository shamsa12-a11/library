
import React from "react"
import Books from "./Books"
import FeaturedBooks from "./FeaturedBooks"
import Header from "./Header"
import Hero from "./Hero"
import Newsletter from "./Newsletter"
import Review from "./Review"
import Testimonials from "./Testimonials"

function Home(){
    return <div>
     <Header/>
     <Hero />
     <Books />
    <FeaturedBooks />
    <Testimonials />
    <Review/>
 <Newsletter/>

    </div>
}
export default Home