import { useRef } from "react";

const StyledDialog = () => {
    const dialogRef = useRef<HTMLDialogElement>(null);

    return (
        <>
            <button
                onClick={() => dialogRef.current?.showModal()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
                Νέο Έξοδο
            </button>

            <dialog
                ref={dialogRef}
                className="rounded-xl p-0 w-full max-w-md shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"
            >
                {/* Header */}
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-900">Νέο Έξοδο</h2>
                </div>

                {/* Body */}
                <div className="px-6 py-4">
                    <p className="text-gray-600">
                        Αυτό είναι ένα styled dialog με Tailwind!
                    </p>
                </div>

                {/* Footer */}
                <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
                    <button
                        onClick={() => dialogRef.current?.close()}
                        className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        Άκυρο
                    </button>
                    <button
                        onClick={() => dialogRef.current?.close()}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Αποθήκευση
                    </button>
                </div>
            </dialog>
        </>
    );
};

export default StyledDialog;