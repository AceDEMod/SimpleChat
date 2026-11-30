import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../supabaseClient'; 

export function useFetchChats(currUserId) {
  const [chats, setChats] = useState([
    { id: 1, name: "empty", unread: 0, messages: [], databaseId: null },
    { id: 2, name: "empty", unread: 0, messages: [], databaseId: null },
    { id: 3, name: "empty", unread: 0, messages: [], databaseId: null },
    { id: 4, name: "empty", unread: 0, messages: [], databaseId: null },
    { id: 5, name: "empty", unread: 0, messages: [], databaseId: null },
  ]);
  const [loading, setLoading] = useState(true);

  const [firstLoad, setFirstLoad] = useState(true);

  if (firstLoad) {
    setChats([
      { id: 1, name: "empty", unread: 0, messages: [], databaseId: null },
      { id: 2, name: "empty", unread: 0, messages: [], databaseId: null },
      { id: 3, name: "empty", unread: 0, messages: [], databaseId: null },
      { id: 4, name: "empty", unread: 0, messages: [], databaseId: null },
      { id: 5, name: "empty", unread: 0, messages: [], databaseId: null },
    ]);
    setFirstLoad(false);
  }

  const loadChats = useCallback(async () => {
      if (!currUserId) {
      setLoading(false);
      return;
    }

    setLoading(true);

    // Query user's active chats (up to 5)
    const { data: dbChats, error } = await supabase
    .from('chats')
    .select(`
      id,
      user1_id,
      user2_id,
      created_at,
      user1_last_read_at,
      user2_last_read_at,
      messages (
        id,
        chat_id,
        sender_id,
        content,
        media_url,
        media_type,
        created_at
      )
    `)
    .or(`user1_id.eq.${currUserId},user2_id.eq.${currUserId}`)
    .order('created_at', { ascending: true }) // Sorts the 5 chat slots (newest chat first)
    .order('created_at', { referencedTable: 'messages', ascending: true }) // Sorts messages inside each chat (oldest to newest)
    .limit(5);

    if (error) {
      console.error('Error fetching chats:', error.message);
      setLoading(false);
      return;
    }

    const fixedSlots = await Promise.all(
      Array.from({ length: 5 }, async (_, index) => {
        const chatData = dbChats?.[index];

        if (chatData) {
          const isUser1 = chatData.user1_id === currUserId;
          const otherUserId = isUser1
            ? chatData.user2_id
            : chatData.user1_id;

          const lastReadAt = isUser1
            ? chatData.user1_last_read_at
            : chatData.user2_last_read_at;

          const unreadCount = (chatData.messages || []).filter((msg) => {
            if (msg.sender_id === currUserId) return false;
            if (!lastReadAt) return true;
            return new Date(msg.created_at) > new Date(lastReadAt);
          }).length;

          // Query username_lookup table for the other user's username
          const { data: userData } = await supabase
            .from('username_lookup')
            .select('username')
            .eq('id', otherUserId)
            .single();

          const username = userData?.username || `User ${otherUserId.slice(0, 6)}`;

          return {
            id: index + 1,
            name: username,
            unread: unreadCount,
            messages: chatData.messages || [],
            databaseId: chatData.id,
          };
        }

        return {
          id: index + 1,
          name: "empty",
          unread: 0,
          messages: [],
          databaseId: null,
        };
      })
    );

    setChats(fixedSlots);
    setLoading(false);
  }, [currUserId]);


  const markChatAsRead = useCallback(async(databaseId) => {
    if (!databaseId || !currUserId) return;
    setChats((prevChats) =>
      prevChats.map((chat) =>
        chat.databaseId === databaseId ? { ...chat, unread: 0 } : chat
      )
    );

    // update supabase
    const { data: chat, error: fetchError } = await supabase
    .from('chats')
    .select('user1_id, user2_id')
    .eq('id', databaseId)
    .single();

    if (fetchError || !chat) {
      console.error('Error finding chat:', fetchError?.message);
      return;
    }

    let columnToUpdate = null;
    if (chat.user1_id === currUserId) {
      columnToUpdate = 'user1_last_read_at';
    } else if (chat.user2_id === currUserId) {
      columnToUpdate = 'user2_last_read_at';
    } else {
      console.error('Current user is not a participant in this chat.');
      return;
    }

    const { error: updateError } = await supabase
      .from('chats')
      .update({ [columnToUpdate]: new Date().toISOString() })
      .eq('id', databaseId);

    if (updateError) {
      console.error('Error marking chat as read:', updateError.message);
    }
  }, [currUserId]);

  useEffect(() => {
    loadChats();
  }, [loadChats]);

  return { chats, loading, refreshChats: loadChats, markChatAsRead, setFirstLoad };
}