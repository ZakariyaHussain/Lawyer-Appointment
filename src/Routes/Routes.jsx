import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../Pages/Home";
import MyBookings from "../Pages/MyBookings";
import Blogs from "../Pages/Blogs";
import ContactUs from "../Pages/ContactUs";
import LawyerDetails from "../Pages/LawyerDetails";
import Error from "../Pages/Error";

const router = createBrowserRouter([
    {
      path: "/",
      // element: <div>Hello World</div>,
      Component: Root,
      errorElement: <Error></Error>,
      children: [
        {
          index: true,
          path: '/',
          Component: Home,
          loader: () => fetch('../LawyersInfo.json'),
        },

        {
          path: '/myBookings',
          Component: MyBookings,
          loader: () => fetch('../LawyersInfo.json'),
        },

        {
          path: '/blogs',
          Component: Blogs,
        },

        {
          
          path: '/lawyersDetails/:id',
          Component: LawyerDetails,
          loader: () => fetch('../LawyersInfo.json'),
        }
      ],
    },
  ]);

  export default router;