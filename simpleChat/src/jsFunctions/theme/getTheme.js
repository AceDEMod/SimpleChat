import { supabase } from "../../supabaseClient";

export const DEFAULT_THEME = {
  myMsg: "bisque",
  otherMsg: "cadetblue",
  chatBg: "rgb(226, 235, 252)",
};
//===================
export async function fetchUserTheme(userId) {
  const { data, error } = await supabase
    .from("user_codes")
    .select("theme")
    .eq("user_id", userId)
    .single();

  if (error || !data?.theme) {
    console.warn("Using default theme:", error?.message);
    return DEFAULT_THEME;
  }

  return { ...DEFAULT_THEME, ...data.theme };
}
//===================
export async function saveUserTheme(userId, theme) {
  const { error } = await supabase
    .from("user_codes")
    .update({ theme })
    .eq("user_id", userId);

  if (error) {
    console.error("Failed to save theme:", error.message);
  }
}