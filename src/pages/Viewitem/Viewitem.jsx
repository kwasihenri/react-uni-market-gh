import React from 'react'
import { testListings } from '../../assets/testList.js';
import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
import "./Viewitem.css"
import { categories } from '../../assets/testList.js'

const Viewitem = () => {
  const {id} = useParams();
  // const itemId = useParams().id;
  const item = testListings.find(item => item._id===id);
  const category = categories.find(cat => cat.catid===item._catid);

  return (
    <div className="viewitem-container">
      <div className="itembox">
        <div className="itemcard card">
          <h1>{item._name}</h1>
          <div className="imgbox"><img src={item._img} alt={item._name} /></div>
        </div>
        <div className="iteminfocard card">
          <Link to="/shop" className="backbtn btn"><i className="fa fa-shop"></i>Back to Shop</Link>
          <h3>Listing Information</h3>
          <h2 className="itemprice">Ghc{parseFloat(item._price).toFixed(2)}</h2>
          <hr />
          <p className="iteminfo">{item._info}</p>
          <p className="catinfo"><i className="fa fa-tag"></i>Category: {category.catname}</p>
          <p className="loc"><i className="fa fa-map-marker"></i>Location: {item._loc}</p>
          <hr />
          <p className="catinfo">{category.catinfo}</p>
          <hr />
          <p><b>View More Images Would be Added Soon</b></p>
          <div className="imgs">
            <i className="fa fa-image"></i><i className="fa fa-image"></i><i className="fa fa-image"></i><i className="fa fa-image"></i><i className="fa fa-image"></i>
          </div>
          <Link to={"/report/"+item._id} className="reportbtn btn"><i className="fa fa-clock"></i>Report Seller/Listing</Link>
        </div>
       
      </div>
    </div>
  )
}

export default Viewitem