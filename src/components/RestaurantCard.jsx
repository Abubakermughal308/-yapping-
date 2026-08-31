
const RestaurantCard = (props)=>{
    const {itemsData} = props;
  
    const{name, cloudinaryImageId, cuisines, avgRating, costForTwo} = itemsData;

    return(
<div className="h-auto sm:w-60 mx-2.5 my-2.5 md:w-70  rounded-2xl bg-white">
   
        <img className="w-full rounded-2xl" src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_508,h_320/"+cloudinaryImageId} alt={name} />

    <div className="p-2 text-lg md:text-xl pb-0.5" style={{textDecoration: "none", color: "#202020"}}>
        <h3 className="font-[cursive]">{name}</h3>
        <p className="text-base opacity-75 ">⭐{avgRating} - {costForTwo}</p>
        <p className="text-base opacity-75">{cuisines[0]}, {cuisines[1]} ....</p>
    </div>
</div>
    );
}
export default RestaurantCard;