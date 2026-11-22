import { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";

export function useFriendCode(currUserId) {
    const [friendCode, setFriendCode] = useState("Loading...");

    useEffect(() => {
        if (!currUserId) {
            setFriendCode("Loading...");
            return;
        }

        const getMyFriendCode = async () => {
            const { data, error } = await supabase
                .from("user_codes")
                .select("friend_code")
                .eq("user_id", currUserId)
                .single();

            if (error) {
                setFriendCode("Error fetching friend code!");
            } else {
                setFriendCode(data.friend_code);
            }
        };

        getMyFriendCode();
    }, [currUserId]);

    async function regenerateFriendCode() {
        const newCode = Math.random().toString(36).substring(2, 8).toUpperCase();

        const { data, error } = await supabase
            .from("user_codes")
            .update({ friend_code: newCode })
            .eq("user_id", currUserId)
            .select("friend_code")
            .single();

        if (error) {
            alert("Failed to update friend code!");
        } else {
            alert("New Friend Code Generated!");
            setFriendCode(data.friend_code);
        }
    }

    return { friendCode, regenerateFriendCode };
}