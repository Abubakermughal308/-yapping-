

const RoundShimmer= () => {
   return (
    <div className="shimmer-container" style={{ 
      display: "flex", 
      flexDirection:"row",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
      
  
    }}>
      {[...Array(6)].map((_, index) => (
        <div key={index} className="shimmer-card-round" >
          <div className="shimmer-image-round"></div>
      
        </div>
      ))}
    </div>
  );
};
export default RoundShimmer;