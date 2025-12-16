import {useState} from "react";
import ControlledDialog from "./ControlledDialog.tsx";
const ControlledDialogPage = () => {
    const [showDialog, setShowDialog] = useState(false);
    return (
        <>
            <button
                onClick={() => setShowDialog(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
                Νέο Έξοδο
            </button>
            <ControlledDialog
            isOpen={showDialog}
            onClose={() => setShowDialog(false)}
            >
                <p>Γεια! Είμαι controlled!</p>
            </ControlledDialog>

        </>
    );
};

export default ControlledDialogPage;