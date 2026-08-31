import React from "react";


const ShimmerRestaurant = () => {
  return (
    <div className="shimmer-container" style={{ 
      display: "flex", 
      flexWrap: "wrap", 
      justifyContent: "center",
      padding: "20px"
    }}>
      {[...Array(8)].map((_, index) => (
        <div key={index} className="shimmer-card">
          <div className="shimmer-image"></div>
          <div className="shimmer-content">
            <div className="shimmer-line long"></div>
            <div className="shimmer-line medium"></div>
            <div className="shimmer-line short"></div>
            <div className="shimmer-line medium" style={{width: "40%"}}></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ShimmerRestaurant;