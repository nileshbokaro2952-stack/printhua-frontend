const ProductCard = ({ product }) => {
  const getRandomPrice = () => {
    const price = Math.floor(Math.random() * (2000 - 199 + 1)) + 199;
    return price;
  };

  const price = product.price || getRandomPrice();
  const discount = Math.floor(Math.random() * 30) + 10;
  const originalPrice = Math.round(price * (100 / (100 - discount)));

  return (
    <div className="product-card">
      <div className="product-image">
        {product.title.substring(0, 30)}...
      </div>
      <h3 className="product-title">{product.title}</h3>
      <div className="product-price">
        <span>₹{price}</span>
        <span className="product-original-price">₹{originalPrice}</span>
        <span className="product-discount">{discount}% off</span>
      </div>
      <span className="product-offer">Special Offer</span>
    </div>
  );
};

export default ProductCard;