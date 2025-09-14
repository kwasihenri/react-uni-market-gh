import React from 'react'
import { Link } from 'react-router-dom'
import './LatestListings.css'

const Latestlistings = ({listings, title}) => {
    if(listings.length==0){
        return(
            <div className='latest-listings'>
                <h1><i className="fa fa-bolt"></i>{title||"Latest Listings"}</h1>
                <div className="listingsbox">
                    <div className="listing-card">
                        <p>Empty Items. Try A new search</p><br />
                    <Link to="/shop" className="backbtn btn"><i className="fa fa-shop"></i>Back to Shop</Link>
                    </div>
                    
                </div>
            </div>
        )
    }
  return (
    <div className='latest-listings'>
        <h1><i className="fa fa-bolt"></i>{title||"Latest Listings"}</h1>
        <div className="listingsbox">
            {
                listings.map(listing => {
                    return (
                        <div className="listing-card" key={listing._id}>
                            <div className="imgbox"><Link to={"/viewitem/"+listing._id}><img src={listing._img} alt={listing._name} /></Link></div>
                            <h3>{listing._name}</h3>
                            <h2>{parseFloat(listing._price).toFixed(2)}</h2>
                            <p>By: <Link to={"/viewseller/"+listing._sellerId}>{listing._seller}</Link></p>
                        </div>
                    )
                })
            }
        </div>
    </div>
  )
}

export default Latestlistings