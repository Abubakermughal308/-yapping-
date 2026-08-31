import { useState } from "react";
const useCartItems = () => {
  const [cartItems, setCartItems] = useState([]);
  const addItems = () => {
    const cartArr = localStorage.getItem("cart")
    setCartItems(JSON.parse(cartArr));
    console.log(cartItems);
    
  };
  const removeItems = (item) => {
    cartItems.filter((arr) => arr?.card?.info?.id != item);
    // console.log(cartItems);
  };
  const clearCart = () => setCartItems([]);
  console.log(cartItems);
  return { cartItems, addItems, removeItems, clearCart };
};
export default useCartItems;
