import ProductCard from './ProductCard';

const ProductCarousel = ({ title, products }) => {
  return (
    <section className="carousel-section">
      <div className="carousel-header">
        <h2 className="section-title">{title}</h2>
        <a href="#" className="view-all">View All</a>
      </div>
      <div className="product-carousel">
        {products.slice(0, 8).map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductCarousel;