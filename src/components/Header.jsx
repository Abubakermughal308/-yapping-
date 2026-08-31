
import { Link } from "react-router";
import { useSelector } from "react-redux";
import useCartItems from "../utilities/useCartItems";
import { CircleUser, ShoppingCart } from "lucide-react";
// import { useState } from "react";
const Header = ({inputText, setInputText}) => {
 const cartItems = useSelector((store)=>store.cart.items)
// const {cartItems} = useCartItems()
  return (
    <div className=" md:flex w-full items-center justify-between  relative  shadow-sm px-4 py-1 bg-white">
     
        <h1 className=" text-2xl md:text-5xl text-orange-600 font-[cursive]"> <Link to="/" >Mr Fooddy</Link></h1>
      
        
          
        <input
        className=" md:w-sm md:mr-40 ms:absolute w-full py-2 px-4 h-14 my-5 md:my-1 bg-gray-100 outline-none rounded-2xl text-xl font-[cursive]"
        type="search"
        value={inputText}
        placeholder="Search For Restaurants"
        onChange={(e) => setInputText(e.target.value)
        }
      />
       <div className="absolute md:top-2 top-0 right-3  flex gap-3 items-center">
       
        <Link className="mx-3" to={"/SignInPage"}>
      <CircleUser className="size-8"/>
        
        </Link> 
       <Link className="flex gap-1 " to={"/cartPage"}>
        <ShoppingCart className="size-14 cursor-pointer"/>     
            <span className="w-full h-full text-xl text-red-500">{cartItems.length>0&&cartItems.length}</span>
        </Link> 
         </div>
       </div>
    

  );
};
export default Header;
//