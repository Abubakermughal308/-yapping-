import {useState , useEffect, } from "react";
const useOnlineStatus = ()=>{
    const [onlineStatus , setOnlineStatus] = useState(true)
    useEffect(()=>{
        checkStatus();
    },[])
const checkStatus = ()=>{
  window.addEventListener( "online", ()=>{
        return setOnlineStatus( true)
    })
    window.addEventListener( "offline", ()=>{
        return setOnlineStatus( false)
    })
}



    return onlineStatus ;
}
export default useOnlineStatus;

// import { useState, useEffect } from "react";

// const useOnlineStatus = () => {
//   const [onlineStatus, setOnlineStatus] = useState(navigator.onLine);

//   useEffect(() => {
//     // Define the function inside useEffect so it's not recreated on every render
//     const handleOnline = () => setOnlineStatus(true);
//     const handleOffline = () => setOnlineStatus(false);

//     // Add event listeners
//     window.addEventListener("online", handleOnline);
//     window.addEventListener("offline", handleOffline);

//     // Cleanup function to remove event listeners
//     return () => {
//       window.removeEventListener("online", handleOnline);
//       window.removeEventListener("offline", handleOffline);
//     };
//   }, []); // Empty dependency array means this runs only once on mount

//   return onlineStatus;
// };

// export default useOnlineStatus;
// import { useEffect, useState } from "react";

// const useOnlineStatus = () => {
//   const [onlineStatus, setOnlineStatus] = useState(true);

//   useEffect(() => {
//     window.addEventListener("offline", () => {
//       setOnlineStatus(false);
//     });

//     window.addEventListener("online", () => {
//       setOnlineStatus(true);
//     });
//   }, []);

//   // boolean value
//   return onlineStatus;
// };

// export default useOnlineStatus;