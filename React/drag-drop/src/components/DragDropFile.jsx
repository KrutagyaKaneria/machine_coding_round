import React, { useState, useRef } from "react";

/**
 * DragDropFile Component
 * 
 * Reusable component for:
 * - Drag and drop file upload (accepts only .txt files)
 * - Click to open file picker
 * - File validation
 * - FileReader to read text content
 * - Display uploaded file content
 * 
 * Props:
 *  - onContentRead: function(content) => void (callback when file is submitted)
 */
export default function DragDropFile({ onContentRead }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileContent, setFileContent] = useState(null);
  const [error, setError] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef(null);

  // ====================================
  // VALIDATION: Check if file is .txt
  // ====================================
  const isValidFile = (file) => {
    const isTextFile = file.type === "text/plain" || file.name.endsWith(".txt");
    return isTextFile;
  };

  // ====================================
  // HANDLE FILE SELECTION (from input)
  // ====================================
  const handleFileSelect = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError(null);

    if (!isValidFile(file)) {
      setError("❌ Only .txt files are allowed!");
      setSelectedFile(null);
      return;
    }

    setSelectedFile(file);
    setError(null);
  };

  // ====================================
  // HANDLE DRAG OVER
  // ====================================
  const handleDragOver = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragOver(true);
  };

  // ====================================
  // HANDLE DRAG LEAVE
  // ====================================
  const handleDragLeave = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragOver(false);
  };

  // ====================================
  // HANDLE DROP
  // ====================================
  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragOver(false);

    const files = event.dataTransfer.files;
    if (files.length === 0) return;

    const file = files[0];
    setError(null);

    if (!isValidFile(file)) {
      setError("❌ Only .txt files are allowed!");
      setSelectedFile(null);
      return;
    }

    setSelectedFile(file);
    setError(null);
  };

  // ====================================
  // HANDLE SUBMIT: Read file using FileReader
  // ====================================
  const handleSubmit = () => {
    if (!selectedFile) {
      setError("⚠️ Please select a file first");
      return;
    }

    setIsLoading(true);
    setError(null);

    // Use FileReader API to read file as text
    const reader = new FileReader();

    reader.onload = (event) => {
      const content = event.target.result;
      setFileContent(content);
      setIsLoading(false);

      // Call callback if provided
      if (onContentRead) {
        onContentRead(content);
      }
    };

    reader.onerror = () => {
      setError("❌ Failed to read file");
      setIsLoading(false);
    };

    // Read file as text
    reader.readAsText(selectedFile);
  };

  // ====================================
  // HANDLE CLICK ON DROP AREA
  // ====================================
  const handleDropAreaClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="drag-drop-container">
      {/* Drag & Drop Area */}
      <div
        className={`drag-drop-area ${isDragOver ? "drag-over" : ""}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleDropAreaClick}
      >
        <div className="drag-drop-content">
          <div className="drop-icon">📄</div>
          <h3>Drag & Drop Your .txt File Here</h3>
          <p>or click to browse</p>
          <p className="file-hint">Only .txt files are allowed</p>
        </div>
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".txt"
        onChange={handleFileSelect}
        style={{ display: "none" }}
      />

      {/* Error Message */}
      {error && <div className="error-message">{error}</div>}

      {/* Selected File Display */}
      {selectedFile && (
        <div className="selected-file">
          <span className="file-icon">✓</span>
          <span className="file-name">
            Selected: <strong>{selectedFile.name}</strong>
          </span>
          <span className="file-size">
            ({(selectedFile.size / 1024).toFixed(2)} KB)
          </span>
        </div>
      )}

      {/* Submit Button */}
      <button
        className="submit-btn"
        onClick={handleSubmit}
        disabled={!selectedFile || isLoading}
      >
        {isLoading ? "Reading file..." : "📤 Submit & Display Content"}
      </button>

      {/* Display File Content */}
      {fileContent && (
        <div className="file-content-container">
          <h4>📋 File Content:</h4>
          <pre className="file-content">{fileContent}</pre>
          <button
            className="reset-btn"
            onClick={() => {
              setFileContent(null);
              setSelectedFile(null);
              setError(null);
            }}
          >
            🔄 Upload Another File
          </button>
        </div>
      )}
    </div>
  );
}
