import {  useContext, useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";
import ShimmerRestaurant from "./ShimmerRestaurant";
import { Link } from "react-router";
import UserContext from "../utilities/UserContext";


const RestaurantContainer = ({inputText}) => {

  const [restaurantItems, setRestaurantItems] = useState([]);
  // const {filterRestaurantItems , setFilterRestaurantItems} = useState([])

  
  useEffect(() => {
    fetchData();
  }, []);
  const fetchData = async () => {
    const data = await fetch(
      "https://corsproxy.io/?https://swiggy-api-4c740.web.app/swiggy-api.json"
    );
    const data2= await fetch("https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9351929&lng=77.66428069999999&restaurantId=150591&submitAction=ENTER")
    const json2= await data2.json();
    // console.log( json2?.data?.cards[2]?.card?.card?.info);
    
    const jsondata = await data.json();
    // console.log(jsondata.data.cards[4].card.card.gridElements.infoWithStyle.restaurants);
    setRestaurantItems(
      jsondata.data.cards[4].card.card.gridElements.infoWithStyle.restaurants
    );
// console.log("https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9351929&lng=77.66428069999999&restaurantId=1003414&submitAction=ENTER");

    
    
  };
return restaurantItems.length === 0 ? (
    <ShimmerRestaurant />
  ) : (
    <div className=" mx-2 md:mx-7 my-4">
      <h2 className="text-lg md:text-3xl font-[cursive] mb-2 ml-6">Restaurants with online food delivery</h2>
      <div className="flex flex-wrap justify-center ">
        {restaurantItems.map((items) => (
          <Link
          className="h-full "
            to={`/restaurant/${items.info.id}`}
            style={{ textDecoration: "none" }}
            key={items.info.id}
          >
            
            <RestaurantCard itemsData={items.info} />
          </Link>
        ))}
      </div>
      <button className="text-lg border border-e-red-500 md:text-2xl grid place-items-center cursor-pointer  hover:bg-red-50 rounded-2xl px-8 py-2 mx-auto font-[cursive] my-3 text-red-400 "> Show More </button>
          <div className="w-95% h-[1px] bg-black opacity-25"></div>
      <div className=""></div>
    </div>
  );
};
export default RestaurantContainer;
