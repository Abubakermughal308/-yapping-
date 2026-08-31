const WhatsOnYourMindCard = (props) => {
    const { itemsData } = props;
//    console.log(itemsData);
   

    return(
           
<div className="shrink-0 cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out">

    <img className=" bg-gray-300 md:w-60 md:h-40 w-20 h-20 rounded-2xl mx-2" src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_508,h_320/"+ itemsData.imageId}/>
</div>
     
            
        
    )
}
export default WhatsOnYourMindCard;