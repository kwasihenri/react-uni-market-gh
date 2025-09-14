import React from 'react'
import "./Navbar.css"
import logo from "../../assets/logo.png"
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
   const navigate = useNavigate();
   const handleNavSubmit=(e)=>{
        e.preventDefault();
        var searchTerm = e.target.searchbox.value;
        var searchLoc = e.target.searchloc.value;
        if(searchTerm && searchLoc){
            navigate("shop/search/"+searchTerm+"/loc/"+searchLoc);
        }else if(searchTerm){
            navigate("shop/search/"+searchTerm);
        }else if(searchLoc){
            navigate("shop/loc/"+searchLoc);
        }else{
            alert("type something or search location");
            return 
        }
        // e.target.searchbox.value="";
        // e.target.searchloc.value="";
        // console.log(e);
    }
  return (
        <nav id='navbar' className="nav navbar">
            <Link to="/shop"><img src={logo} alt="UniMarketGH" /></Link>
            <form onSubmit={(e)=>handleNavSubmit(e)} action="#">
                <select defaultValue={""} name="searchloc" id="location-select">
                    <option value="">--select--</option>
                    <option value="takoradi">Takoradi</option>
                    <option value="accra">Accra</option>
                    <option value="kumasi">Kumasi</option>

                </select>
                <input name="searchbox" type="text" placeholder="eg. Iphone X battery..." className="searchbox" />
                <input type="submit" value="Search" className="searchbtn" />
            </form>
            <div className="ctabtns">
                <Link to={"/viewme/login"} className="loginbtn">Login</Link>
                <Link to={"/post"} className="sellbtn">Sell</Link>
            </div>
        </nav>
  )
}



export default Navbar







