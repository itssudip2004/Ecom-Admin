import Logo from "./Logo";
import NavLinks from "./NavLinks";


function Topbar() {
  return (
    <div className="grid grid-cols-[auto_1fr] md:grid-cols-3 items-center gap-3 p-3 border border-black-50">
      <Logo />
      <NavLinks />
    </div>
  );
}

export default Topbar;
