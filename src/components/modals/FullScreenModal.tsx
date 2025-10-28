import { Modal } from "../ui/modal";
import { useModal } from "../../hooks/useModal";

export const FullScreenModal = () => {
  const { isOpen, openModal, closeModal } = useModal();

  return (
    <>
      <button
        className="bg-brand-500 shadow-theme-xs hover:bg-brand-600 rounded-lg px-4 py-3 text-sm font-medium text-white"
        onClick={openModal}
      >
        Open Modal
      </button>

      <Modal
        isOpen={isOpen}
        onClose={closeModal}
        isFullscreen={true}
        className="flex flex-col h-screen w-full p-6 lg:p-10 bg-white dark:bg-gray-900"
      >
        <div className="overflow-y-auto">
          <h4 className="text-title-sm mb-7 font-semibold text-gray-800 dark:text-white/90">
            Modal Heading
          </h4>
          <p className="text-sm leading-6 text-gray-500 dark:text-gray-400">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque
            euismod est quis mauris lacinia pharetra. Sed a ligula ac odio
            condimentum aliquet a nec nulla. Aliquam bibendum ex sit amet ipsum
            rutrum feugiat ultrices enim quam.
          </p>
          <p className="mt-5 text-sm leading-6 text-gray-500 dark:text-gray-400">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque
            euismod est quis mauris lacinia pharetra. Sed a ligula ac odio
            condimentum aliquet a nec nulla. Aliquam bibendum ex sit amet ipsum
            rutrum feugiat ultrices enim quam odio condimentum aliquet a nec nulla
            pellentesque euismod est quis mauris lacinia pharetra.
          </p>
          <p className="mt-5 text-sm leading-6 text-gray-500 dark:text-gray-400">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque
            euismod est quis mauris lacinia pharetra.
          </p>
        </div>

        <div className="mt-8 flex w-full items-center justify-end gap-3 pb-16">
          <button
            onClick={closeModal}
            type="button"
            className="shadow-theme-xs flex justify-center rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200"
          >
            Close
          </button>
          <button
            type="button"
            className="bg-brand-500 shadow-theme-xs hover:bg-brand-600 flex justify-center rounded-lg px-4 py-3 text-sm font-medium text-white"
          >
            Save Changes
          </button>
        </div>
      </Modal>
    </>
  );
};

