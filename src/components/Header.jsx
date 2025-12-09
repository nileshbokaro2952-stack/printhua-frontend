
import { FaSearch, FaUser, FaShoppingCart, FaBars } from 'react-icons/fa';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <a href="/" className="logo">
          <span>Printhua</span>
        </a>
        
        <div className="search-bar">
          <form className="search-form">
            <input 
              type="text" 
              className="search-input" 
              placeholder="Search for products, brands and more"
            />
            <button type="submit" className="search-button">
              <FaSearch />
            </button>
          </form>
        </div>
        
        <div className="header-actions">
          <button className="action-button">
            <FaUser />
            <span>Login</span>
          </button>
          
          <button className="action-button cart-icon">
            <FaShoppingCart />
            <span>Cart</span>
            <span className="cart-count">3</span>
          </button>
          
          <button className="action-button">
            <FaBars />
            <span>More</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;