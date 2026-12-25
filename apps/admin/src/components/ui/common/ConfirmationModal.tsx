"use client";

import { useShallow } from "zustand/shallow";
import { Button } from "@zyncat/ui/button";
import { Dialog } from "@zyncat/ui/dialog";
import useUIStore from "@/stores/UIStore";

export default function ConfirmationModal() {
  const { isOpen, data } = useUIStore(
    useShallow((state) => state.modals.confirmation),
  );
  const closeModal = useUIStore((state) => state.closeAllModals);

  return (
    <Dialog
      open={isOpen}
      onOpenChange={closeModal}
      size="sm"
      tone={data?.danger ? "danger" : "default"}
      title={data?.title}
      description={data?.message}
      footer={
        <>
          <Button variant="secondary" onClick={closeModal}>
            Cancel
          </Button>
          <Button
            variant={data?.danger ? "danger" : "primary"}
            onClick={() => {
              data?.onConfirm();
              closeModal();
            }}
          >
            {data?.confirmText}
          </Button>
        </>
      }
    />
  );
}
