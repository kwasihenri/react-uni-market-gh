import React from 'react'
import { useParams } from 'react-router-dom'
import Latestlistings from '../../components/Latestlistings/Latestlistings';
import { testListings, categories } from '../../assets/testList'
import Categories from '../../components/Categories/Categories';

const Shop = () => {
  const {search, loc, cat} = useParams();
  const listings = testListings;
  // var items;
  
  if(cat){
    const items = testListings.filter((listing)=>listing._catid===cat)
    return(
      <div>
        <Latestlistings listings={items} title={"Items in "+categories.find((category)=>category.catid===cat).catname}/>
      </div>
    )
  }
  if(search && loc){
    const items = testListings.filter((listing)=>listing._loc.toLowerCase()===loc.toLowerCase() && (listing._name.toLowerCase().includes(search.toLowerCase()) || listing._info.toLowerCase().includes(search.toLowerCase())));
    return(
      <div>
        <Latestlistings listings={items} title={"Filtered Items"}/>
      </div>
    )
  }else if(search){
    const items = testListings.filter((listing)=>(listing._name.includes(search) || listing._info.toLowerCase().includes(search.toLowerCase())));
    return(
      <div>
        <Latestlistings listings={items} title={"Filtered Items"}/>
      </div>
    )
  }else if(loc){
    const items = testListings.filter((listing)=>listing._loc.toLowerCase()===loc.toLowerCase());
    return(
      <div>
        <Latestlistings listings={items} title={"Filtered Items In "+loc.toUpperCase()}/>
      </div>
    )
  }else{
    return(
      <div>
        <Latestlistings listings={listings}/>
        <Categories categories={categories}/>
      </div>
    )
  }
}

export default Shop




