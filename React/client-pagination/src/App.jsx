import React from "react";
import Pagination from "./components/Pagination";
import ITEMS from "./data/items";
import "./styles.css";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>🎯 Client-Side Pagination Demo</h1>
        <p>A fully reusable React pagination component with 100 items</p>
      </header>

      <main className="app-main">
        <Pagination
          data={ITEMS}
          initialPageSize={10}
          renderItem={(item) => (
            <div className="custom-item">
              <div className="item-badge">#{item.id}</div>
              <div className="item-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          )}
        />
      </main>

      <footer className="app-footer">
        <p>Built with React • Client-Side Pagination • 100% Reusable</p>
      </footer>
    </div>
  );
}

export default App;
