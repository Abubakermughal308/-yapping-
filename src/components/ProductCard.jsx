const ProductCard = (props)=>{
    const {itemsData} = props;
  
    const{title, images, description, rating, price} = itemsData;

    return(
<div className="restaurant-card">
   
        <img className="res-img" src={images[1]} alt={name} />

    <div className="res-details" style={{textDecoration: "none", color: "#202020"}}>
        <h3>{title}</h3>
        <p>{rating} - ${price}</p>
        <p>{description}</p>
    </div>
</div>
    );
}
export default ProductCard;