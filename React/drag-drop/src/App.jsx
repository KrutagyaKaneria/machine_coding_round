import React, { useState } from "react";
import DragDropFile from "./components/DragDropFile";
import "./styles.css";

export default function App() {
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const handleContentRead = (content) => {
    const timestamp = new Date().toLocaleString();
    setUploadedFiles([
      ...uploadedFiles,
      {
        id: Date.now(),
        timestamp,
        content
      }
    ]);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎯 Drag & Drop File Upload</h1>
        <p>Upload .txt files and view their content</p>
      </header>

      <main className="app-main">
        <DragDropFile onContentRead={handleContentRead} />

        {uploadedFiles.length > 0 && (
          <section className="uploaded-files-section">
            <h2>📚 Uploaded Files ({uploadedFiles.length})</h2>
            <div className="files-list">
              {uploadedFiles.map((file) => (
                <div key={file.id} className="file-history-item">
                  <div className="file-history-header">
                    <span className="history-timestamp">⏰ {file.timestamp}</span>
                    <button
                      className="delete-btn"
                      onClick={() =>
                        setUploadedFiles(
                          uploadedFiles.filter((f) => f.id !== file.id)
                        )
                      }
                    >
                      🗑️
                    </button>
                  </div>
                  <pre className="history-content">{file.content}</pre>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="app-footer">
        <p>
          💡 <strong>Machine Coding Round Project</strong> - Drag & Drop File
          Upload with FileReader API
        </p>
      </footer>
    </div>
  );
}
