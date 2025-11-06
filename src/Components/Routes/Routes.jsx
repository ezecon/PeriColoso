import { createBrowserRouter } from "react-router-dom";
import Main from "../Main/Main";
import Products from "../Products/Products";
import { Login } from "../../Pages/Login/Login";
import { Register } from "../../Pages/Register/Register";
import TakeNote from "../TakeNote/TakeNote";


const router = createBrowserRouter([
    {
        path: "/",
        element: <Main />,
        children:[
            {
              path:'products',
              element:<Products/>
            },
            {
              path:'due-note',
              element:<TakeNote/>
            },

        ]
    },
    {
        path:"/login",
        element:<Login/>
    }
    ,
    {
        path:"/register",
        element:<Register/>
    }

]);

export default router;
