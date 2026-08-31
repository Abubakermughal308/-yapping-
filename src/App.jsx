import { createBrowserRouter, RouterProvider, Outlet } from "react-router";
import ReactDom from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
import RestaurantMenu from "./components/RestaurantMenu";
import Error from "./components/Error";
import UserPage from "./components/UserPage";
import CartPage from "./components/CartPage"
import TopRatedMenu from "./components/TopRatedMenu";
import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import appStore from "./utilities/appStore";

import UserContext from "./utilities/UserContext";

const AppLayout = () => {
  const [userName, setUserName] = useState("Abubaker");


  console.log(userName);

  return (
    <div>
        <Provider store={appStore}>
      <UserContext value={{loggedInUser : userName}}>
        <Header  />
        <Outlet />
      </UserContext>
      </Provider>
    </div>
  );
};
const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Body  />,
      },

      {
          path:'/cartPage',
          element:<CartPage/>
      },

      {
        path: "/restaurant/:resId",
        element: <RestaurantMenu />,
      },

      {
        path: "/SignInPage",
        element: <UserPage />,
      },
    ],
    errorElement: <Error />,
  },
]);

const root = ReactDom.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />);


//  inputText={inputText}
// inputText={inputText} setInputText={setInputText}
//   const [inputText, setInputText] = useState("");
//   console.log("Current input text:", inputText);
//   useEffect(() => {
//     setUserName("Abubaker Mughal");
//   }, []);
// value={{ inputValue: inputText }}