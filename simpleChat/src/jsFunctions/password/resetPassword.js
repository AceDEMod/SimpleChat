import { supabase } from "../../supabaseClient";
import passCheck from "./checkPasswordRequirement";

export async function resetPassword(e, currentPass, newPass,repeatPass) {
        e.preventDefault();

        const currentVal = currentPass.current.value;
        const newVal = newPass.current.value;
        const repeatVal = repeatPass.current.value;

        // check if the two new password fields match
        if (newVal !== repeatVal) {
            alert("New passwords do not match!");
            return;
        }

        // if new password doesnt fit requirements
        if (!passCheck(newVal)) {return;}

        // get the currently logged-in user's email
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError || !user) {
            alert("Could not verify current user session.");
            return;
        }

        // verify the current password by attempting a sign-in
        const { error: verifyError } = await supabase.auth.signInWithPassword({
            email: user.email,
            password: currentVal,
        });

        if (verifyError) {
            alert("Current password is incorrect.");
            return;
        }

        // update new password
        const { error: updateError } = await supabase.auth.updateUser({
            password: newVal,
        });

        if (updateError) {
            alert("Failed to update password: " + updateError.message);
        } else {
            alert("Password updated successfully!");
            currentPass.current.value = "";
            newPass.current.value = "";
            repeatPass.current.value = "";
        }
    }