import "../stylesHeader/deleteAccount.css"
import deleteAccount from "../../jsFunctions/deleteAccount";

export default function DeleteAccount({ mychats, setPage, resetParametersForLogout }) {

    const activeChats = mychats.filter
        (chat => chat.databaseId !== null).length;


    async function checkDeleteCondition() {
        if (activeChats!==0) {
            alert("All chats need to be deleted first!");
            return;
        }
        
        const confirmed = window.confirm(
        "Are you sure you want to permanently delete your account?"
        );

        if (!confirmed) return;

        const { success, error } = await deleteAccount();

        if (success) {
            resetParametersForLogout()
            setPage("first")
        } else {
            alert(`Failed to delete account: ${error}`);
        }
    }

    // =============================

    return (
        <div className="mainDiv">
            <h1>Delete Account</h1><br/>
            <p>*To delete account delete all chats!</p>

            <button 
            className="deleteB"
            onClick={() => checkDeleteCondition()}
            >Delete Account</button>
        </div>
    )
}