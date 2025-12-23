import { useState } from "react";
import Modal from"./modal";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <h2>Hello Modal 👋</h2>
        <p>This is a reusable modal component</p>
      </Modal>
    </>
  );
}

export default App