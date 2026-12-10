import { Link } from "react-router-dom";

function NavLinks() {
  return (
    <div className="grid grid-cols-5 items-center gap-2 md:gap-8 text-xl md:text-lg whitespace-nowrapcol col-span-2 md:col-span-1">
      <Link to="/Products">Products</Link>
      <Link to="/">AddProducts</Link>
      <Link to="/EditProduct">EditProduct</Link>
      <Link to="/Stats">Stats</Link>
      <Link to="/stats">About US</Link>
    </div>
  );
}

export default NavLinks;
