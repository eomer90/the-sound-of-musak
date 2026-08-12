interface ModalProp {
  addedText: string;
  openModal: boolean;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
}

function Modal({ openModal, addedText, setOpenModal }: ModalProp) {
  if (!openModal) {
    return null;
  }

  const closeModal = () => {
    setOpenModal(false);
  };

  const isSuccess = addedText.includes("added to cart");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 text-center shadow-2xl">
        <h2 className="text-2xl font-bold text-zinc-950">
          {isSuccess ? "Success" : "Warning"}
        </h2>

        <p className="mt-4 text-sm leading-6 text-zinc-500">{addedText}</p>

        <button
          onClick={closeModal}
          className="mt-7 w-full rounded-md bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default Modal;
