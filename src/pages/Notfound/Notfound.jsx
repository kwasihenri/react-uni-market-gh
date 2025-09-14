import React from 'react'
import { Link } from 'react-router-dom'
import "./Notfound.css"

const Notfound = () => {
  return (
    <div className="notfoundbox">
        <h1><i className="fa fa-bolt"></i></h1>
        <h1>404 Not Found</h1>
        <p>The page you're looking for doesn't exist.</p>
        <Link to="/shop">Go Home</Link>
    </div>
  )
}

export default Notfound