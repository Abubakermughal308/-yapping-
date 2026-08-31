import { createSlice , current } from "@reduxjs/toolkit";


const cartSlice= createSlice({
    name : "cart",
    initialState:{
       items:  [],
     totalQuantity : 0,
     totalAmount:0

    },
 reducers: {
  AddItems: (state, action) => {
    const newItem = action.payload;
    // Find existing item safely
    const existingItem = state.items.find(
      (item) => item?.card?.info?.id === newItem?.card?.info?.id
    );
    // 3. Calculate price once
    const price = newItem.card.info.price / 100;
    if (existingItem) {
      // 4. Update existing item
      existingItem.Quantity += 1;
      existingItem.totalprice += price;
    } else {
      // 5. Add new item with proper structure
      state.items.push({
        ...newItem,
        Quantity: 1,
        totalprice: price
      });
    }

    // 6. Update cart totals
    state.totalQuantity += 1;
    state.totalAmount += price;
  },

  RemoveItems: (state, action) => {
    const idToRemove = action.payload; // Should be just the ID string
         
    // 1. Find item to remove (for updating totals)
    const itemToRemove = state.items.find(
      item => {
         item?.card?.info?.id === idToRemove?.card?.info?.id
     
      } 
    );
    if (itemToRemove) {
      // 2. Filter out the item
      state.items = state.items.filter(
        item => item?.card?.info?.id !== idToRemove
      );
      
      // 3. Update totals
      state.totalQuantity -= itemToRemove.Quantity || 0;
      state.totalAmount -= itemToRemove.totalprice || 0;
    }
  },

  ClearCart: (state) => {
    // Proper way to clear arrays in Immer
    state.items = [];
    state.totalQuantity = 0;
    state.totalAmount = 0;
  },

  quantityIncrease:(state , action) =>{
  const increasing =  action.payload;
  const existingItem = state.items.find(item=>item?.card?.info?.id === increasing?.card?.info?.id)
  existingItem.Quantity += 1;
  existingItem.totalprice += increasing?.card?.info?.price/100
state.totalQuantity ++ ;
state.totalAmount += existingItem?.card?.info?.price/100
  } ,
   quantitydecrease:(state , action) =>{
  const increasing =  action.payload;
  const existingItem = state.items.find(item=>item?.card?.info?.id === increasing?.card?.info?.id)
  existingItem.Quantity -= 1;
  existingItem.totalprice -= increasing?.card?.info?.price/100
if (state.totalQuantity <= 0) {
  state.totalQuantity = 0  ;
} 
state.totalQuantity-- ;
state.totalAmount -= existingItem?.card?.info?.price/100
  } 
  
}
})
export const {AddItems , RemoveItems , ClearCart , quantityIncrease,quantitydecrease} = cartSlice.actions;
export default cartSlice.reducer;