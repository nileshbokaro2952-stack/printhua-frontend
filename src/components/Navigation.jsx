const Navigation = () => {
  const categories = [
    'Wall Decorations',
    'Stickers & Decals',
    'Stationery',
    'Home Decor',
    'Office Supplies',
    'Gift Items',
    'Custom Prints',
    'Special Offers'
  ];

  return (
    <nav className="navbar">
      <div className="nav-container">
        <ul className="nav-list">
          {categories.map((category, index) => (
            <li key={index} className="nav-item">
              <a href="#" className="nav-link">{category}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;