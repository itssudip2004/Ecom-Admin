
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddProduct from "./pages/AddProduct"
import Home from "./pages/Home";
import Stats from "./component/Stats";


export default function App() {
 return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} >
      <Route index element ={<AddProduct />} />
       <Route path="/Stats" element={<Stats />} ></Route>
      </Route>
    </Routes>
    </BrowserRouter>
  )
}
