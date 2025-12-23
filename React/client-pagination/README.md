# 🎯 Client-Side Pagination Demo

A fully reusable, feature-rich React pagination component that works entirely on the client side.

## ✨ Features

- ✅ **Load all data at once** - 100 items loaded upfront
- ✅ **Client-side slicing** - Fast array-based pagination
- ✅ **Prev/Next navigation** - Disabled states handled
- ✅ **Page number buttons** - Active page highlighted
- ✅ **Custom page size** - Choose 3, 5, 10, or 20 items per page
- ✅ **Fully reusable** - Works with any dataset
- ✅ **Optimized with useMemo** - Prevents unnecessary re-renders
- ✅ **Beautiful UI** - Modern, responsive design

## 🚀 Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The app will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
client-pagination/
├── src/
│   ├── components/
│   │   └── Pagination.jsx    # Reusable pagination component
│   ├── data/
│   │   └── items.js           # Sample data (100 items)
│   ├── App.jsx                # Main app
│   ├── main.jsx               # Entry point
│   └── styles.css             # Styling
├── index.html
├── package.json
└── vite.config.js
```

## 🧩 How It Works

### Core Pagination Logic

```javascript
const start = (currentPage - 1) * pageSize;
const end = start + pageSize;
const currentItems = data.slice(start, end);
```

### Total Pages Calculation

```javascript
const totalPages = Math.ceil(data.length / pageSize);
```

### Why Reset Page on Size Change?

When page size changes, total pages change, so we reset to page 1 to avoid out-of-range errors.

## 🎨 Component Usage

```jsx
<Pagination
  data={yourData}
  initialPageSize={10}
  renderItem={(item) => (
    <div>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </div>
  )}
/>
```

## 🔧 Tech Stack

- React 18
- Vite
- Pure CSS
- useMemo for optimization

## 📝 Best Use Cases

- Machine coding rounds
- UI exams/assignments
- Small datasets (< 1000 items)
- Offline-ready applications
- Quick prototypes

## 🎓 Key Learnings

1. **Array slicing** for pagination
2. **useMemo** for performance optimization
3. **Component reusability** patterns
4. **State management** for UI controls
5. **Responsive design** principles

---

Built with ❤️ for learning and interview prep
