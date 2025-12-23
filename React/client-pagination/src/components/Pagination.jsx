import React, { useState, useMemo } from "react";

/**
 * Reusable Client-Side Pagination Component
 * 
 * Props:
 *  - data: Array of items to paginate
 *  - initialPageSize: Number (default items per page)
 *  - renderItem: Function to render each item
 */
export default function Pagination({ 
  data = [], 
  initialPageSize = 10,
  renderItem 
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);

  // Calculate total pages
  const totalPages = Math.ceil(data.length / pageSize);

  // Get current page items using useMemo for optimization
  const currentItems = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;
    return data.slice(start, end);
  }, [currentPage, pageSize, data]);

  // Handle page navigation
  const handlePrevious = () => {
    setCurrentPage(prev => Math.max(1, prev - 1));
  };

  const handleNext = () => {
    setCurrentPage(prev => Math.min(totalPages, prev + 1));
  };

  const handlePageClick = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Handle page size change
  const handlePageSizeChange = (e) => {
    const newSize = Number(e.target.value);
    setPageSize(newSize);
    setCurrentPage(1); // Reset to first page when page size changes
  };

  // Generate page number buttons
  const renderPageNumbers = () => {
    return [...Array(totalPages)].map((_, index) => {
      const pageNumber = index + 1;
      return (
        <button
          key={pageNumber}
          onClick={() => handlePageClick(pageNumber)}
          className={currentPage === pageNumber ? "page-btn active-page" : "page-btn"}
        >
          {pageNumber}
        </button>
      );
    });
  };

  return (
    <div className="pagination-container">
      {/* Controls Section */}
      <div className="pagination-controls">
        <div className="page-size-selector">
          <label>
            Items per page:&nbsp;
            <select value={pageSize} onChange={handlePageSizeChange}>
              <option value={3}>3</option>
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
          </label>
        </div>
        <div className="page-info">
          Showing {currentItems.length} of {data.length} items
        </div>
      </div>

      {/* Items List */}
      <div className="items-list">
        {currentItems.length > 0 ? (
          currentItems.map(item => (
            <div key={item.id} className="item-card">
              {renderItem ? renderItem(item) : (
                <>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </>
              )}
            </div>
          ))
        ) : (
          <div className="no-items">No items to display</div>
        )}
      </div>

      {/* Pagination Navigation */}
      <div className="pagination-nav">
        <button 
          onClick={handlePrevious} 
          disabled={currentPage === 1}
          className="nav-btn"
        >
          ← Previous
        </button>

        <div className="page-numbers">
          {renderPageNumbers()}
        </div>

        <button 
          onClick={handleNext} 
          disabled={currentPage === totalPages || totalPages === 0}
          className="nav-btn"
        >
          Next →
        </button>
      </div>

      {/* Page Status */}
      <div className="page-status">
        Page {currentPage} of {totalPages}
      </div>
    </div>
  );
}
