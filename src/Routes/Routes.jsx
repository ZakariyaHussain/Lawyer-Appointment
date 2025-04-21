import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../Pages/Home";
import MyBookings from "../Pages/MyBookings";
import Blogs from "../Pages/Blogs";
import ContactUs from "../Pages/ContactUs";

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
        }
      ],
    },
  ]);

  export default router;