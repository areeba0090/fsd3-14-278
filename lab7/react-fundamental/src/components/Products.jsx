import { useEffect, useState } from "react";

const Products = () => {
  const [products, setProducts] = useState([]); 
// usestate always return an array and a function
// async - wait until the data arrives 
  const loadProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProducts(data.products);
      console.log(data.products);
    } catch (error) {
      console.log("Error:", error);
    }
  };
  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <>
     <style>{`
        .products-page {
          max-width: 1200px;
          margin: 0 auto;
          padding: 24px 16px;
          font-family: system-ui, -apple-system, sans-serif;
        }

        .products-heading {
          font-size: 1.75rem;
          margin-bottom: 24px;
          color: #111827;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 20px;
        }

        .product-card {
          display: flex;
          flex-direction: column;
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .product-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
        }

        .product-image {
          width: 100%;
          height: 190px;
          object-fit: cover;
          background-color: #f3f4f6;
        }

        .product-body {
          display: flex;
          flex-direction: column;
          flex: 1;
          padding: 16px;
        }

        .product-title {
          font-size: 1.1rem;
          margin: 0 0 8px;
          color: #111827;
        }

        .product-description {
          font-size: 0.9rem;
          line-height: 1.45;
          color: #4b5563;
          margin: 0 0 14px;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .product-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: auto;
          padding-bottom: 14px;
        }

        .product-price {
          font-size: 1rem;
          margin: 0;
          color: #059669;
        }

        .product-rating {
          font-size: 0.9rem;
          margin: 0;
          font-weight: 500;
          color: #d97706;
        }

        .add-to-cart-btn {
          width: 100%;
          padding: 10px 14px;
          border: none;
          border-radius: 8px;
          background-color: #2563eb;
          color: #ffffff;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }

        .add-to-cart-btn:hover {
          background-color: #1d4ed8;
        }
      `}</style>

      <section className="products-page">
        <h1 className="products-heading">
          Total {products.length} Products found
        </h1>

        <div className="products-grid">
          {products.map((item) => (
            <article className="product-card" key={item.id}>
              <img
                className="product-image"
                src={item.thumbnail}
                alt={item.title}
              />
              <div className="product-body">
                <h2 className="product-title">{item.title}</h2>
                <p className="product-description">{item.description}</p>
                <div className="product-meta">
                  <h3 className="product-price">Price: ${item.price}</h3>
                  <h4 className="product-rating">Rating: {item.rating}</h4>
                </div>
                <button className="add-to-cart-btn">Add to cart</button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};
export default Products;