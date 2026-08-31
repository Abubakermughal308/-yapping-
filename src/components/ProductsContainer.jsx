import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import ShimmerRestaurant from "./ShimmerRestaurant";
import { Link } from "react-router";

const ProductContainer = () => {
  const [productItems, setProductItems] = useState([]);
  useEffect(() => {
    fetchData();
  }, []);
  const fetchData = async () => {
    const data = await fetch(
'https://dummyjson.com/products/category/smartPhones'    );
    const jsondata = await data.json();
    // console.log(jsondata.data.cards[4].card.card.gridElements.infoWithStyle.restaurants);
    setProductItems(jsondata?.products);
    console.log(jsondata.products

    );
    
   
  };
  

  return productItems.length === 0 ? (
    <ShimmerRestaurant />
  ) : (
    <div className="res-container">
      <h2>Restaurants with online food delivery</h2>
      <div className="card-container">
        {productItems.map((items) => (
          <Link
            to={`/restaurant/${items.id}`}
            style={{ textDecoration: "none" }}
            key={items.id}
          >
            <ProductCard itemsData={items} />
          </Link>
        ))}
      </div>
      <div className="bottom-line"></div>
    </div>
  );
};
export default ProductContainer;
