import Header from './components/Header'
import Navigation from './components/Navigation'
import HeroBanner from './components/HeroBanner'
import CategoryCards from './components/CategoryCard'
import ProductCarousel from './components/ProductCarousel'
import Footer from './components/Footer'
import { categories, products } from './data/products'

function App() {
  return (
    <div className="app">
      <Header />
      <Navigation />
      <main className="main-content">
        <HeroBanner />
        <CategoryCards categories={categories} />
        <ProductCarousel 
          title="Best Deals on Prints" 
          products={products.filter(p => p.category === 'wall_decoration')}
        />
        <ProductCarousel 
          title="Featured Stickers" 
          products={products.filter(p => p.category === 'sticker' || p.category === 'laptop_skin_decal')}
        />
        <ProductCarousel 
          title="Home & Office Essentials" 
          products={products.filter(p => p.category === 'coaster' || p.category === 'mousepad' || p.category === 'bookmark')}
        />
      </main>
      <Footer />
    </div>
  )
}

export default App