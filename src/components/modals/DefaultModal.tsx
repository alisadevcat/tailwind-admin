import { Modal } from "../ui/modal";
import { useModal } from "../../hooks/useModal";

export const DefaultModal = () => {
  const { isOpen, openModal, closeModal } = useModal();

  return (
    <>
      <button
        className="px-4 py-3 text-sm font-medium text-white rounded-lg bg-brand-500 shadow-theme-xs hover:bg-brand-600"
        onClick={openModal}
      >
        Open Modal
      </button>

      <Modal
        isOpen={isOpen}
        onClose={closeModal}
        className="max-w-[600px] p-6 lg:p-10"
      >
        <div>
          <h4 className="font-semibold text-gray-800 mb-7 text-title-sm dark:text-white/90">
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
            euismod est quis mauris lacinia pharetra. Sed a ligula ac odio.
          </p>

          <div className="flex items-center justify-end w-full gap-3 mt-8">
            <button
              onClick={closeModal}
              type="button"
              className="flex w-full justify-center rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 sm:w-auto"
            >
              Close
            </button>
            <button
              type="button"
              className="flex justify-center w-full px-4 py-3 text-sm font-medium text-white rounded-lg bg-brand-500 shadow-theme-xs hover:bg-brand-600 sm:w-auto"
            >
              Save Changes
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

