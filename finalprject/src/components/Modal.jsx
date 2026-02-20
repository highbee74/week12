function Modal({ closeModal }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded">
        <h2 className="text-xl font-bold">
          Order Confirmed 🎉
        </h2>
        <button
          onClick={closeModal}
          className="bg-blue-500 text-white px-4 py-2 mt-4 rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default Modal;