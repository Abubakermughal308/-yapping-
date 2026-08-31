import { useSelector } from "react-redux";
import { ClearCart, RemoveItems ,quantityIncrease,quantitydecrease} from "../utilities/cartSlice";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";

import { useState } from "react";
import useCartItems from "../utilities/useCartItems";
const CartPage = () => {
    // const {removeItems , clearCart , cartItems} = useCartItems();
    
  const cartItems = useSelector((store) => store.cart.items);
  const totalAmount = useSelector((store)=>store.cart.totalAmount)
  console.log(cartItems);
  const dispatch = useDispatch();
  const handleClearCart = () => {
    dispatch(ClearCart());
    // clearCart()
  };
  const handleRemoveItem =(item)=>{
    dispatch(RemoveItems(item?.card?.info?.id))
    // removeItems(item?.card?.info?.id)
    console.log("remove clicked");
    


  }
const  handleDecreaseItem = (item)=>
  {
  dispatch(quantitydecrease(item))
}
const  handleIncreaseItem = (item)=>
  {
  dispatch(quantityIncrease(item))
}
  return cartItems.length === 0 ? (
    <div className="text-center my-auto  ">
      <h1 className="font-bold text-2xl">your cart is empty</h1>
      <p className="text-xl ">You can go and visit our Top Reastaurants </p>
      <Link
        
        to={"/"}
      >
        <button className=" flex border text-2xl p-2 mx-auto rounded-xl border-amber-50 bg-orange-400 hover:bg-orange-500 text-white cursor-pointer my-1.5">Visit our Top Restaurants</button>
      </Link>
    </div>
  ) : (
    <div className="md:flex">
     
    <div className="text-center w-full md:w-8/12 ml-2.5 my-5 px-4">
      <div className="flex justify-between px-2.5">
        <h1 className="font-[cursive] text-5xl">Cart</h1>
        {
          <button
            onClick={handleClearCart}
            className="border font-bold text-bold px-2 bg-black text-white cursor-pointer "
          >
            CLEAR ☠️
          </button>
        }
      </div>
      <div className="">
        {cartItems.map((item) => (
            
           <div
            key={item?.card?.info?.id}
            className="border-b-1 mx-2.5 flex justify-between my-5 gap-x-1.5 py-5 px-2"
          >
            
            
            <div className="w-9/12">
              <div className="md:text-xl text-base font-bold">
                {item?.card?.info?.name}
              </div>
              <div className="text-sm md:text-sm font-bold">
                Rs:{" "}
                {item?.card?.info?.price
                  ? item.card.info.price / 100
                  : item.card.info.defaultPrice / 100}
              </div>
              <div className="text-[10px] md:text-xs">
                {item?.card?.info?.description}
              </div>
            </div>
            <div className="w-full md:w-3/12 mx-auto">
            <button onClick={()=>handleRemoveItem(item)} className="text-2xl cursor-pointer w-full mb-2.5 pr-0"><i class="fa-solid fa-xmark"></i></button>
              {item?.card?.info?.imageId && (
                <img
                  className="w-full h-auto"
                  src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_508,h_320/${item.card.info.imageId}`}
                  alt={item?.card?.info?.name || "Food item"}
                />
              )}
              <div className="flex justify-between w-full border-2">
              {  item.Quantity > 1 && <button className="border-r text-xl w-full" onClick={()=>handleDecreaseItem(item)}>-</button>}
                <h1 className="w-full text-xl">{item?.Quantity <  0 ? item?.Quantity === 0 :item.Quantity}</h1>
                <button className="border-l text-xl w-full" onClick={()=>handleIncreaseItem(item)}>+</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
     <div className="border-2  br-2.5 w-full px-4 md:w-4/12">
        <h1 className="border-b-2 text-3xl font-[bold] text-center p-1 ">Items to deliver</h1>
        <div className="p-1.5 border-b-2">
          {cartItems.map((items)=>{
            return(
            <div key={items?.card?.info?.id} className="flex justify-between ">
              <div className="text-xl">{items?.card?.info?.name}</div>
              <div>{items.Quantity}</div>
              <div>Price : {items.totalprice}</div>
            </div>
            )
          })}
        </div>
        <div className="flex justify-between text-2xl font-bold p-1.5">
          <h1>Total</h1>
          <h1>{totalAmount}</h1>
        </div>
        <button className="text-3xl w-full bg-red-400 hover:bg-red-500 text-amber-50 border-amber-50 p-1.5 rounded-2xl my-1 cursor-pointer">Deliver 🚚</button>
      </div>
    </div>
  );
};
export default CartPage;
