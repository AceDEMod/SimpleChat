export async function getChat(currUserId, targetUserId) {

  const [user1_id, user2_id] = currUserId < targetUserId 
    ? [currUserId, targetUserId] 
    : [targetUserId, currUserId];

  // 1. Check if chat already exists
  const { data: existingChat } = await supabase
    .from('chats')
    .select('id')
    .eq('user1_id', user1_id)
    .eq('user2_id', user2_id)
    .maybeSingle();

  if (existingChat) return existingChat.id;
}