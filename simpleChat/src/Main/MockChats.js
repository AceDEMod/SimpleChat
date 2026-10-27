// mockChats.js

export const chat1 = [
    {
        sender: "Peter",
        text: "Hey everyone! Welcome to Chat 1.",
        fileUrl: null,
        fileName: null,
        fileType: null
    },
    {
        sender: "Peter",
        text: "Glad to be here. Let's get started.",
        fileUrl: null,
        fileName: null,
        fileType: null
    }
];

export const chat2 = [];

export const chat3 = [
    {
        sender: "Alex",
        text: "This is Chat 3. Testing quick replies.",
        fileUrl: null,
        fileName: null,
        fileType: null
    }
];

export const chat4 = [];

export const chat5 = [];

// ==================================

export const mychats = [
        { id: 1, name: "Peter", unread: 2, messages: chat1 },
        { id: 2, name: "John", unread: 0, messages: chat2 },
        { id: 3, name: "Alex", unread: 1, messages: chat3 },
        { id: 4, name: "empty chat", unread: 0, messages: chat4 },
        { id: 5, name: "empty chat", unread: 0, messages: chat5 }
    ];

