
import {createBrowserRouter,RouterProvider} from "react-router-dom";

import Home from "./components/Home.jsx";
import About from "./components/about.jsx";
import DashBord from "./components/dashBord.jsx";
import NavBar from "./components/nav.jsx";
import Footer from "./components/footer.jsx";

const router = createBrowserRouter([
  {path: "/", 
  element: <div> <NavBar/> <Home/> <Footer/> </div>},

  {path: "/about",
  element: <div> <NavBar/> <About/> <Footer/> </div>},

  {path: "/dashBord",
  element: <div> <NavBar/> <DashBord/> <Footer/></div>}
]);


function App() {

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
