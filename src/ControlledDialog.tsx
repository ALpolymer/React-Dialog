import {useEffect, useRef  } from "react";
import * as React from "react";

interface ControlledDialogProps {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
}

const ControlledDialog = ({isOpen, onClose, children}:ControlledDialogProps) => {

    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;

       if(!dialog) return

        if(isOpen){
            dialog.showModal()
        } else {
            dialog.close()
        }

    }, [isOpen]);

    useEffect(() => {
        const dialog = dialogRef.current;
        if(!dialog) return

        const handleCancel = (e: Event) => {
            e.preventDefault()
            onClose()
        }

        dialog.addEventListener('cancel', handleCancel)

        return () => {
            dialog.removeEventListener('cancel', handleCancel)
        }

    }, [onClose]);

    const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
        if(e.target === dialogRef.current) {
            onClose()
        }
    }

    return (
        <dialog
        ref={dialogRef}
        onClick={handleBackdropClick}
        className="m-auto rounded-xl p-0 w-full max-w-md shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"
        >
            {children}

            <button onClick={onClose} className="p-4">
                Close
            </button>
        </dialog>
    );
};

export default ControlledDialog;