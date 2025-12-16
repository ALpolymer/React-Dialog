import {useEffect, useRef  } from "react";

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
    return (
        <dialog
        ref={dialogRef}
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