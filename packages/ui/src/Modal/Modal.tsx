import { X } from "@<owner>/psmc-icons";
import {
  createContext,
  type ForwardedRef,
  forwardRef,
  type ReactNode,
  useContext,
} from "react";
import {
  Dialog as AriaDialog,
  type DialogProps as AriaDialogProps,
  Heading as AriaHeading,
  Modal as AriaModal,
  ModalOverlay as AriaModalOverlay,
  type ModalOverlayProps as AriaModalOverlayProps,
  composeRenderProps,
} from "react-aria-components";
import { IconButton } from "../IconButton/IconButton.tsx";
import { joinClasses } from "../shared/classes.ts";

export type ModalSize = "sm" | "md";

// PSMC Modal takes the React Aria ModalOverlay props (isDismissable, isOpen, onOpenChange and so on).
// Dismissal is React Aria's: a modal is not dismissable on an outside click unless isDismissable is set.
export interface ModalProps extends Omit<AriaModalOverlayProps, "children"> {
  /** sm (480px, default) or md (640px). */
  size?: ModalSize;
  /** The Dialog. Render functions are not supported, so the close button can read the modal context. */
  children?: ReactNode;
}

// Set by Modal for its content, so Dialog shows the close button only inside a modal.
const ModalSurfaceContext = createContext(false);

// The scrim (ModalOverlay) and the card (Modal). The card is a React Aria Modal, so focus is trapped
// and Escape closes it, with focus returned to the trigger.
export const Modal = forwardRef(function Modal(
  props: ModalProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const { size = "sm", children, ...rest } = props;
  return (
    <AriaModalOverlay
      {...rest}
      className={composeRenderProps(rest.className, (custom) =>
        joinClasses("psmc-ui-modal-overlay", custom),
      )}
    >
      <AriaModal
        ref={ref}
        className={joinClasses("psmc-ui-modal", `psmc-ui-modal--${size}`)}
      >
        <ModalSurfaceContext.Provider value={true}>
          {children}
        </ModalSurfaceContext.Provider>
      </AriaModal>
    </AriaModalOverlay>
  );
});

export interface DialogProps extends Omit<AriaDialogProps, "children"> {
  /** Shown in the heading style. It is the dialog's accessible name (React Aria title slot). */
  title?: ReactNode;
  /** Right-aligned actions, for example a secondary cancel and a primary confirm. */
  actions?: ReactNode;
  children?: ReactNode;
}

// The dialog content. Inside a Modal, a close button sits top right (tertiary sm IconButton, wired to
// React Aria's close slot), unless the role is alertdialog. A Popover uses the same Dialog without a
// close button.
export const Dialog = forwardRef(function Dialog(
  props: DialogProps,
  ref: ForwardedRef<HTMLElement>,
) {
  const { title, actions, children, className, ...rest } = props;
  const inModal = useContext(ModalSurfaceContext);
  const showClose = inModal && rest.role !== "alertdialog";
  return (
    <AriaDialog
      {...rest}
      ref={ref}
      className={joinClasses(
        "psmc-ui-dialog",
        typeof className === "string" ? className : undefined,
      )}
    >
      {showClose ? (
        <IconButton
          slot="close"
          variant="tertiary"
          size="sm"
          label="Close"
          className="psmc-ui-dialog__close"
        >
          <X />
        </IconButton>
      ) : null}
      {title ? (
        <AriaHeading slot="title" className="psmc-ui-dialog__title">
          {title}
        </AriaHeading>
      ) : null}
      {children ? (
        <div className="psmc-ui-dialog__content">{children}</div>
      ) : null}
      {actions ? (
        <div className="psmc-ui-dialog__actions">{actions}</div>
      ) : null}
    </AriaDialog>
  );
});
