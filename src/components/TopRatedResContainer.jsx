import { useState, useEffect } from "react";
import TopRatedCards from "./TopRatedCards";
import ShimmerRestaurant from "./ShimmerRestaurant";
import { Link } from "react-router-dom";
const TopRatedResContainer = () => {
  const [ topRatedItems, setTopRatedItems ] = useState([]);
  useEffect(() => {
    fetchData();
  }, []);
  const fetchData = async () => {
    const data = await fetch(
      "https://swiggy-api-4c740.web.app/swiggy-api.json"
    );
   
    const jsondata = await data.json();
    
    setTopRatedItems(
      jsondata?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants.reverse()
    
    );
    
    
      //  console.log(  jsondata?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
      //       ?.restaurants);
      //  console.log(topRatedItems[0].id);
  };
   if (topRatedItems.length === 0) {
    return <ShimmerRestaurant />;
  }
  return (
    <div className=" md:w-[95%] mx-2 md:mx-10 my-3 px-2  ">
      <h2 className="text-xl md:text-3xl font-[cursive] mb-2" >Top Rated Restaurants</h2>
      <div className="flex justify-between gap-y-3 overflow-x-auto scroll-smooth md:scroll-auto scroll-container">
        {topRatedItems.map((items) => (
    
          
          <Link className="h-full" key={items.info.id} to={`/restaurant/${items.info.id}`}><TopRatedCards  resData={items}/></Link>
))}
      </div>
          <div className="w-95% h-[1px] bg-black opacity-25"></div>
    </div>
  );
};
export default TopRatedResContainer;
