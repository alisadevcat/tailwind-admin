import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { DefaultModal } from "../../components/modals/DefaultModal";
import { VerticallyCenteredModal } from "../../components/modals/VerticallyCenteredModal";
import { FormModal } from "../../components/modals/FormModal";
import { FullScreenModal } from "../../components/modals/FullScreenModal";
import { AlertModal } from "../../components/modals/AlertModal";
import PageMeta from "../../components/common/PageMeta";

export default function Modals() {
  return (
    <div className="mx-auto max-w-(--breakpoint-2xl) p-4 pb-20 md:p-6 md:pb-6">
       <PageMeta
        title="React.js Modals | TailAdmin - React.js Admin Dashboard Template"
        description="This is React.js Modals page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <PageBreadcrumb pageTitle="Modals" />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2 xl:gap-6">
        <div className="rounded-2xl border border-gray-200 bg-white sm:col-span-1 dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="px-6 py-5">
            <h3 className="text-base font-medium text-gray-800 dark:text-white/90">
              Default Modal
            </h3>
          </div>
          <div className="border-t border-gray-100 p-6 dark:border-gray-800">
            <DefaultModal />
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white sm:col-span-1 dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="px-6 py-5">
            <h3 className="text-base font-medium text-gray-800 dark:text-white/90">
              Vertically Centered Modal
            </h3>
          </div>
          <div className="border-t border-gray-100 p-6 dark:border-gray-800">
            <VerticallyCenteredModal />
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white sm:col-span-1 dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="px-6 py-5">
            <h3 className="text-base font-medium text-gray-800 dark:text-white/90">
              Form in Modal
            </h3>
          </div>
          <div className="border-t border-gray-100 p-6 dark:border-gray-800">
            <FormModal />
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white sm:col-span-1 dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="px-6 py-5">
            <h3 className="text-base font-medium text-gray-800 dark:text-white/90">
              Full Screen Modal
            </h3>
          </div>
          <div className="border-t border-gray-100 p-6 dark:border-gray-800">
            <FullScreenModal />
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
          <div className="px-6 py-5">
            <h3 className="text-base font-medium text-gray-800 dark:text-white/90">
              Modal Based Alerts
            </h3>
          </div>
          <div className="border-t border-gray-100 p-6 dark:border-gray-800">
            <div className="flex flex-wrap items-center gap-3">
              <AlertModal
                type="success"
                buttonLabel="Success Alert"
                modalTitle="Well Done!"
                message="Lorem ipsum dolor sit amet consectetur. Feugiat ipsum libero tempor felis risus nisi non. Quisque eu ut tempor curabitur."
              />
              <AlertModal
                type="info"
                buttonLabel="Info Alert"
                modalTitle="Information Alert!"
                message="Lorem ipsum dolor sit amet consectetur. Feugiat ipsum libero tempor felis risus nisi non. Quisque eu ut tempor curabitur."
              />
              <AlertModal
                type="warning"
                buttonLabel="Warning Alert"
                modalTitle="Warning Alert!"
                message="Lorem ipsum dolor sit amet consectetur. Feugiat ipsum libero tempor felis risus nisi non. Quisque eu ut tempor curabitur."
              />
              <AlertModal
                type="danger"
                buttonLabel="Danger Alert"
                modalTitle="Danger Alert!"
                message="Lorem ipsum dolor sit amet consectetur. Feugiat ipsum libero tempor felis risus nisi non. Quisque eu ut tempor curabitur."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
