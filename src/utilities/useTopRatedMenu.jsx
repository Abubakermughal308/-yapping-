import { useEffect , useState } from "react";
const useTopRatedMenu = (topRatedId) =>{
     const [topRatedItems, setTopRatedItems] = useState([]);
  
     useEffect(() => {
    fetchData();
  }, []);

       const fetchData = async () => {
        // console.log(topRatedId);
        
    const data = await fetch(
      `https://corsproxy.io/?https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9351929&lng=77.66428069999999&restaurantId=${topRatedId}&submitAction=ENTER`
    );
    const jsonData = await data.json();
    // console.log("jsonData", jsonData);
    
   
    setTopRatedItems(
      jsonData?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[2]
        ?.card?.card?.itemCards
    );
    // console.log(  jsonData?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[4]
    //     ?.card?.card?.itemCards);
    
  };
return topRatedItems;
}
export default useTopRatedMenu;