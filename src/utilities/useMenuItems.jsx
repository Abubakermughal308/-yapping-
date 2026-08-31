import { useEffect, useState } from "react";
const useMenuItems = (resId) =>{
  // console.log(resId);
  
     const [menuItems, setMenuItems] = useState([]);
      const [ResInfo, setResInfo] = useState([]);
     useEffect(() => {
    fetchData();
  }, []);
       const fetchData = async () => {
    const data = await fetch(
      `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9351929&lng=77.66428069999999&restaurantId=${resId}&submitAction=ENTER`
    );
    const jsonData = await data.json();
    setResInfo(jsonData?.data?.cards[2]?.card?.card?.info) ;
const catagories =     jsonData?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter(c => c?.card?.card?.["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory")
    setMenuItems(
      catagories
        );
    // console.log( "categories",catagories)
   

    
  };
return {menuItems , ResInfo};
}
export default useMenuItems;