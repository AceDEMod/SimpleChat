import { supabase } from '../../supabaseClient.js'; 
/**
 * Invokes the Supabase RPC function to create or fetch a chat using target username and code.
 * Handles the 5-chat active limit and prevents self-chat.
 */
export default async function addByFriendCode(currUserId, targetUsername, targetCode) {
  if (!currUserId) {
    return { success: false, error: 'User not logged in' };
  } // fail safe

  try {
    const { data: chatId, error } = await supabase.rpc('create_chat_by_code', {
      target_username: targetUsername,
      target_code: targetCode,
    });

    if (error) {
      return { success: false, error: error.message }; // error ( like friend code? )
    }

    return { success: true, chatId }; // chat added
  } catch (err) { 
    return { success: false, error: err.message };// system error?
  }
}