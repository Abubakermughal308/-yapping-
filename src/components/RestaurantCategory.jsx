import { useState } from "react";
import { useDispatch } from "react-redux";
import { AddItems } from "../utilities/cartSlice";

import useCartItems from "../utilities/useCartItems";


const RestaurantCategory = ({ categorydata ,showMenu , setShowMenu }) => {
   
    // console.log(categorydata);
   const {addItems} = useCartItems();
    // const [showItems , setShowItems] = useState(false)
    // Safely access nested data
    const title = categorydata?.card?.card?.title;
    const itemCards = categorydata?.card?.card?.itemCards || [];
    // console.log(title);
    const dispatch = useDispatch();
    const showHandle = ()=>{
        setShowMenu();
    }
    const handleAddItems=(item )=>{
     dispatch(AddItems(item));
    addItems()     
    localStorage.setItem("cart" ,JSON.stringify(item))
    }
    
    
   
    
    return (
        <div className="bg-gray-100 my-4  rounded-3xl shadow-lg  ">
            <div className=" text-lg md:text-2xl p-2 flex justify-between font-[cursive] bg-gray-200 cursor-pointer"  onClick={showHandle}>
                <span>{title} ({categorydata?.card?.card?.itemCards.length})</span>
                <span>⬇️</span>
            </div>
            <div>
                { showMenu && itemCards.map((item,index) => (
                    <div 
                        key={item?.card?.info?.id} 
                        className="border-b-1 mx-2.5 flex justify-between my-5 gap-x-1.5 py-5 px-2"
                    >
                        <div className="w-9/12">
                            <div className="md:text-xl text-base font-bold">
                                {item?.card?.info?.name}
                            </div>
                            <div className="text-sm md:text-sm font-bold">
                                Rs: {item?.card?.info?.price ? (item.card.info.price / 100) : (item.card.info.defaultPrice / 100)}
                            </div>
                            <div className="text-[10px] md:text-xs">
                                {item?.card?.info?.description}
                            </div>
                        </div>
                        <div className="w-3/12">
                            {item?.card?.info?.imageId && (
                                <img
                                    className="w-full h-auto"
                                    src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_508,h_320/${item.card.info.imageId}`}
                                    alt={item?.card?.info?.name || "Food item"}
                                />
                                
                            )}
                             <button onClick={()=>handleAddItems(item,index)} className="p-1 absolue w-full text-lg bg-gray-200 cursor-pointer">Add +</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RestaurantCategory;