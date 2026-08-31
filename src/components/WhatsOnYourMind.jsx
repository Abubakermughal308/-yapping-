import WhatsOnYourMindCard from "./whatsOnYourMindCard"
import RoundShimmer from "./RoundShimmer";
import { useState, useEffect } from "react";

const WhatsOnYourMind = () => {
    const [whatsOnYourMindItems, setWhatsOnYourMindItems] = useState([]);
    useEffect(() => {
        fetchData();
    },[])
    const fetchData = async()=>{
        const data = await fetch("https://swiggy-api-4c740.web.app/swiggy-api.json");
        const jsondata = await data.json();
        setWhatsOnYourMindItems(jsondata.data.cards[0].card.card.imageGridCards.info)
        //  console.log(jsondata?.data?.cards[0]?.card?.card?.imageGridCards?.info);
        // console.log(jsondata)
    }

    return whatsOnYourMindItems.length===0 ?
      <RoundShimmer/>

    : (
        <div className=" mx-auto w-11/12 mt-2.5  overflow-hidden">
            <h2 className="md:text-3xl text-xl font-[cursive] ">Whats On Your Mind ?</h2>
            <div className="flex   overflow-x-auto [scrollbar-width: none] my-3">
            {whatsOnYourMindItems.map((items) =>  <WhatsOnYourMindCard key={items.id} itemsData={items}/>)}
            </div>
            <div className="w-full border-1 bg-black opacity-75"></div>
        </div>
    )
}
export default WhatsOnYourMind;