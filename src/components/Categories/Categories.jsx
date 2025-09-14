import React from 'react'
import "./Categories.css"
import { Link } from 'react-router-dom'

const Categories = ({categories}) => {
  return (
    <div className='categories-div'>
        <h1><i className="fa fa-th"></i>Top Categories</h1>
        <div className="categoriesbox">
            {
                categories.map((category) => {
                    return(
                        <div key={category.catid} className="catcard">
                            <div className="imgbox"><Link to={"/shop/cat/"+category.catid}><img src={category.catimg} alt={category.catname} /></Link></div>
                            <h3>{category.catname}</h3>
                        </div>
                    )
                })
            }
        </div>
    </div>
  )
}

export default Categories