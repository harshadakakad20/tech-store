import ProductCard from "../components/ProductCard";

function products() {
  return (
    <>
    <h1 style={{textAlign:"center",margin:"40px"}}>
        Our Products
      </h1>
      <ProductCard
        title="HP Victus Laptop"
        description="Powerful gaming laptop with high-performance specs"
        price={59999}
        imageUrl="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
      />

      <ProductCard
        title="iPhone 15"
        description="Latest Apple smartphone with advanced features"
        price={74999}
        imageUrl="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
      />

      <ProductCard
        title="Smart Watch"
        description="Feature-rich smartwatch with health monitoring"
        price={4999}
        imageUrl="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
      />

      <ProductCard
        title="Bluetooth Headphones"
        description="Wireless headphones with excellent sound quality"
        price={2999}
        imageUrl="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
      />

      <ProductCard
        title="Gaming Mouse"
        description="Ergonomic gaming mouse with high-precision sensor"
        price={1499}
        imageUrl="https://images.unsplash.com/photo-1527814050087-3793815479db?w=500"
        turnoffDiscount={true}
      />

      <ProductCard
        title="Mechanical Keyboard"
        description="High-quality mechanical keyboard with tactile switches"
        price={3499}
        imageUrl="https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500"
      />
    </>
  );
}

export default products;