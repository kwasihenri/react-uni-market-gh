import React from 'react'
import ladiesShoppingImg from '../../assets/ladieshopping.jpg'
import './Home.css'
import Latestlistings from '../../components/Latestlistings/Latestlistings'
import { testListings } from '../../assets/testList'
import { categories } from '../../assets/testList'
import Categories from '../../components/Categories/Categories'

const Home = () => {
  const listings = testListings;
  const topcategories = categories;
  
  return (
    <>
      <header className='header'>
        <img src={ladiesShoppingImg} alt="Ladies Shopping Image" />
        <div className="onbox">
          <h1>Welcome to UniMarketGH</h1>
          <p>
            A student-focused marketplace that enables 
            university students to buy and sell items 
            such as textbooks, electronics, and furniture 
            efficiently within their campus community.
          </p>
          <form action="./shop" className="searchform">
            <input type="text" placeholder="Search: eg. Airforce White..." />
            <button type="submit"><i className="fa fa-search"></i></button>
          </form>
        </div>
        
      </header>
      <Latestlistings listings={listings}/>
      <Categories categories={topcategories} />
    </>
  )
}

export default Home