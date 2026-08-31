import useTopRatedMenu from "../utilities/useTopRatedMenu"
import { useParams } from "react-router";
import BoxShimmer from "./boxShimmer";
import useMenuItems from "../utilities/useMenuItems";

const TopRatedMenu = () => {
 
 
  const { resId } = useParams();
 const {menuItems ,ResInfo }= useMenuItems(resId);
//  console.log("topRatedMenu" , topRatedMenu);
 

  


  // if (topRatedMenu.length === 0) return <BoxShimmer />;
  const {
    name,
    cuisines,
    totalRatingsString,
    costForTwoMessage,
    cloudinaryImageId,
  } = ResInfo;

  return (
    <div className="w-11/12 md:w-6/12 mx-auto my-3 ">
      <h1 className="font-[cursive] text-4xl my-2.5 mx-1.5">{name}</h1>
      <div className=" flex justify-between items-center rounded-2xl px-2.5 bg-gray-100 shadow-2xl ">
        <div>
          <h4 className="text-xl font-[cursive]">{cuisines.join(", ")}</h4>
          <h4 className="text-md ">
            {totalRatingsString} - {costForTwoMessage}
          </h4>
        </div>

        <img
          className="w-20 h-20 md:w-35 md:h-35 mx-2.5 my-2.5 rounded-xl"
          src={
            "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_508,h_320/" +
            cloudinaryImageId
          }
          alt={name}
        />
      </div>
      <div>
        {menuItems.map(
          (categories) => (
            // console.log("categories",categories?.card?.card)
            
            <RestaurantCategory
              key={categories?.card?.card?.categoryId}
              categorydata={categories?.card?.card}
            />
          )

          //return statement is imp
        )}
      </div>
    </div>
  );
};
export default TopRatedMenu;
