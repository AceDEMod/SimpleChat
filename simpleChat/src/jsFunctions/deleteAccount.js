import { supabase } from "../supabaseClient";

export default async function deleteAccount() {
  const { error } = await supabase.rpc("delete_own_account");

  if (error) {
    console.error("Error deleting account:", error.message);
    return { success: false, error: error.message };
  }

  await supabase.auth.signOut();
  return { success: true };
}