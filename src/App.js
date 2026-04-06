import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true); 
    fetch("https://dummyjson.com/products")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        return res.json();
      })
      .then((data) => {
        // Защита: если структура неожиданная — пустой массив
        setProducts(Array.isArray(data.products) ? data.products : []);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setError(err.message || "Ошибка загрузки товаров");
      })
      .finally(() => setLoading(false));
  }, []);

  // Функции

  function handleDelete(id) {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  function scrollToFooter(){
                  window.scrollTo({
                    top: document.body.scrollHeight,
                    behavior: "smooth"
                  });
                }

function renderStars(rating) {
  const filledStars = Math.round(rating || 0);
  const totalStars = 5;
  return "★".repeat(filledStars) + "☆".repeat(totalStars - filledStars);
}


  return (
    <div className="App">
      <header className="app-header">
        <h1 className="site-title">My Shop</h1>
        <button className="scroll-down" onClick={scrollToFooter}> ⬇ Вниз </button>
      </header>

      <main>
        {loading && <p className="status">Загрузка товаров...</p>}
        {error && <p className="status error">Ошибка: {error}</p>}
        {!loading && !error && products.length === 0 && (
          <p className="status">Товары не найдены.</p>
        )}

        <div className="products">
          {products.map((item) => (
            <div
              key={item.id}
              className="product-card"
              onDoubleClick={() => handleDelete(item.id)}
              title="Двойной клик — удалить"
            >
                
              <div className="thumb-wrap">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="thumb"
                  onError={(e) => {
                    e.currentTarget.src =
                      "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='150'><rect width='100%' height='100%' fill='%23eee'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23999' font-size='14'>No image</text></svg>";
                  }}
                />
              </div>

              <h3 className="title">{item.title}</h3>
              <p className="price">{item.price} $</p>
              <p className="rating">{renderStars(item.rating)} <span className="rating-num">({item.rating?.toFixed(1) ?? "—"})</span>
              </p>
            </div>
          ))}
        </div>
      </main>

      <footer className="app-footer">
        <p>© 2025 My Shop</p>
      </footer>
    </div>
  );
}

export default App;
