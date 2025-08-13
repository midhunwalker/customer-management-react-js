// components/Modal.tsx
import React from 'react';

interface ModalProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ title, onClose, children }) => (
  <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center">
    <div className="bg-white rounded-lg w-full max-w-md p-6 relative shadow-xl">
      <button
        onClick={onClose}
        className="absolute top-3 right-3 text-gray-500 hover:text-black text-2xl"
      >
        &times;
      </button>
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      {children}
    </div>
  </div>
);

export default Modal;
