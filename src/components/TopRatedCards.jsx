const TopRatedCards = (props)=> {
    const { resData } = props;
    const { name, cloudinaryImageId, cuisines, avgRating ,costForTwo} = resData.info
    return(
        <div className="w-30 mx-3.5 my-2 md:w-[250px] h-auto border-none bg-white rounded-2xl">

    <img className="w-full h-auto rounded-2xl overflow-hidden" src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_508,h_320/" + cloudinaryImageId}/>

<div className="px-1 text-md md:text-lg pb-0.5">
    <h3 className="font-[cursive]">{name}</h3>
    <p className=" text-[10px] md:text-sm opacity-75">⭐{avgRating} - {costForTwo}</p>
    <p className="text-[10px] md:text-sm opacity-75">{cuisines[0]}, {cuisines[2]}...</p>
    
</div>
        </div>
    );
}
export default TopRatedCards;