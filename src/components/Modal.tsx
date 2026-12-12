import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";
type Props = Omit<ComponentPropsWithoutRef<"dialog">, "open" | "onClose"> & {
  onClose: () => void;
};
export function Modal({ onClose, children, ...props }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);
  return (
    <dialog {...props} ref={ref} onClose={onClose}>
      {children}
    </dialog>
  );
}
