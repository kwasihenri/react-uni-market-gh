import voltic from "./productImages/voltic.jpg"
import dell from "./productImages/dellLaptop.jpg"
import technoPhone from "./productImages/technoPhone.jpg"
import bigoo from "./productImages/bigoo.jpg"
import home from "./categoryImages/home.png"
import fashion from "./categoryImages/fashion.png"
import electronics from "./categoryImages/electronics.png"

export const testListings = [
    { 
      _id: "1",
      _name: "Techno Phone",
      _price: "450",
      _img: technoPhone,
      _seller: "BadMan",
      _info: "No info on item yet [[place holder]]",
      _catid: "2",
      _loc: "Takoradi",
      _sellerId: "1"
    },
    { 
      _id: "2",
      _name: "Dell Latitude 7490",
      _price: "2850",
      _img: dell,
      _seller: "Henri",
      _info: "No info on item yet [[place holder]]",
      _catid: "2",
      _loc: "Accra",
      _sellerId: "2"
    },
    { 
      _id: "3",
      _name: "Voltic Mineral Water",
      _price: "18.00",
      _img: voltic,
      _seller: "Henri",
      _info: "No info on item yet [[place holder]]",
      _catid: "1",
      _loc: "Accra",
      _sellerId: "2"
    },
    { 
      _id: "4",
      _name: "Bigoo Drinks",
      _price: "42",
      _img: bigoo,
      _seller: "FreeBoy",
      _info: "No info on item yet [[place holder]]",
      _catid: "1",
      _loc: "Takoradi",
      _sellerId: "3"
    },
  ];
export const categories = [
  {
    catid : "1",
    catimg: home,
    catname: "Hostels",
    catinfo: "Sample Category Info [Placeholder]"
  },
  {
    catid : "2",
    catimg: electronics,
    catname: "Electronics",
    catinfo: "Sample Category Info [Placeholder]"
  },
  {
    catid : "3",
    catimg: fashion,
    catname: "Fashion & Clothing",
    catinfo: "Sample Category Info [Placeholder]"
  },
];


