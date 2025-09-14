
import React from 'react'
import "./Footer.css"
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <>
    <footer className="footer">
        <div className="footerbox">
            
            <h2><i className="fa fa-sun"></i>About Us</h2>
            <p>
                The goal of this platform is to 
                help students sell and buy products 
                with ease.
            </p>
            <p className="transparentpill"><i className="fa fa-map-marker"></i>NewAmanful, Takoradi Ghana</p>
            <p className="transparentpill"><Link to="tel:+233596332484"><i className="fa fa-phone"></i>(+233) 59 - 633 - 2484</Link></p>
            <p className="transparentpill"><Link to="/dropmail" className="transparentpill"><i className="fa fa-envelope"></i>support@unimarketgh.rf.gd</Link></p>

        </div>
        <div className="footerbox">
            <h2><i className="fa fa-sun"></i>Useful Links</h2>
            <div className="footerlinks">
                <Link to="/shop">All Ads</Link>
                <Link to="/shop">Featured Ads</Link>
                <Link to="/post">Become a Seller</Link>
                <Link to="/promote">Promote your Ads</Link>
            </div>
        </div>
        <div className="footerbox">
            <h2><i className="fa fa-sun"></i>More Useful Links</h2>
            <div className="footerlinks">
                <Link to="/about/privacy-policy">Privacy Policy</Link>
                <Link to="/about/terms">Terms Of Use</Link>
                <Link to="/about/readfaqs">FAQs</Link>
                <Link to="/about">More About Us</Link>
            </div>
        </div>
    </footer>
    <div className="downstrip">
        <p>&copy; 2025 | All Rights Reserved | <a href="https://devrehen.rf.gd/?for=webdev" className="transparentpill">DEVREN</a> Software Solutions</p>
        <a href="#" onClick={(e)=>moveToTop(e)} className="backtotop hide">↑</a>
    </div>
    </>
  )
}
function moveToTop(e){
    e.preventDefault();
    window.scrollTo({top: "0px", behavior: "smooth"});
}
window.addEventListener("scroll", ()=>{
    if(window.scrollY>300){
        document.querySelector(".backtotop").classList.remove("hide");
        document.querySelector(".backtotop").classList.add("show");
    }else{
        document.querySelector(".backtotop").classList.remove("show");
        document.querySelector(".backtotop").classList.add("hide");
    }
})

export default Footer

