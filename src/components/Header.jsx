
import Navigation from "./Navigation";

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <a href="#" className="logo">
          Õpikeskus
        </a>

        <Navigation />
      </div>
    </header>
  );
}

export default Header;
