import { 
  FaHome, 
  FaStickyNote, 
  FaPenAlt, 
  FaGift, 
  FaPrint, 
  FaTag,
  FaBriefcase,
  FaStar
} from 'react-icons/fa';

const CategoryCards = ({ categories }) => {
  const iconComponents = {
    home: FaHome,
    sticker: FaStickyNote,
    stationery: FaPenAlt,
    gift: FaGift,
    print: FaPrint,
    offer: FaTag,
    office: FaBriefcase,
    featured: FaStar
  };

  return (
    <section className="category-section">
      <h2 className="section-title">Shop by Category</h2>
      <div className="category-grid">
        {categories.map((category, index) => {
          const IconComponent = iconComponents[category.icon] || FaStar;
          return (
            <div key={index} className="category-card">
              <IconComponent className="category-icon" />
              <h3 className="category-name">{category.name}</h3>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default CategoryCards;