import { useEffect } from 'react';
import { supabase } from '../supabaseClient'; // Adjust path to your Supabase client

//========================================
//======== One Issue: ====================
//========================================
// That warning (Cookie "__cf_bm" has been rejected for invalid domain)
// comes from Cloudflare Bot Management, which Supabase uses on its 
// infrastructure. 
// 
// When your React app opens a WebSocket connection to 
// Supabase Realtime from localhost, Cloudflare tries to set a tracking 
// cookie for .supabase.co, and your browser (especially Firefox or 
// Safari) rejects it because your site is running on localhost.You can 
// safely ignore it. It is completely harmless, only happens in local 
// development, and does not block Realtime messages or database queries 
// from working.
//========================================

export function useMessageListener(currUserId, refreshChats) {
  useEffect(() => {
    if (!currUserId) return;

    const channel = supabase
      .channel('messages-listener')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
        },
        (payload) => {
          // Only refresh if the message was sent by someone else
          if (payload.new.sender_id !== currUserId) {
            refreshChats();
          }
        }
      )
      // get newest created chat
      .on(
                "postgres_changes",
                {
                    event: "*",
                    schema: "public",
                    table: "chats",
                },
                () => {
                    refreshChats();
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [currUserId]);
}