import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../Pages/Home";
import MyBookings from "../Pages/MyBookings";
import Blogs from "../Pages/Blogs";
import ContactUs from "../Pages/ContactUs";
import LawyerDetails from "../Pages/LawyerDetails";

const router = createBrowserRouter([
    {
      path: "/",
      // element: <div>Hello World</div>,
      Component: Root,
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
        },

        {
          path: '/blogs',
          Component: Blogs,
        },

        {
          path: '/contactUs',
          Component: ContactUs,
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