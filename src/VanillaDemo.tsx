import {useRef} from "react";

const VanillaDemo = () => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    return (
        <>
            <button onClick={() => dialogRef.current?.showModal()}>
                Open Modal
            </button>

            <dialog ref={dialogRef}>
                <p>Native dialog μέσα σε React!</p>
                <button onClick={() => dialogRef.current?.close()}>
                    Close
                </button>
            </dialog>
        </>
    );
};

export default VanillaDemo;