// src/api/messagingApi.js

// Mock users
const users = ["alice", "bob", "charlie", "dave"];

// Mock conversations
let conversations = [
  {
    id: 1,
    participants: ["alice", "bob"],
    messages: [
      { sender: "alice", text: "Hey Bob! How are you?", timestamp: Date.now() - 3600000 },
      { sender: "bob", text: "I'm good Alice! How about you?", timestamp: Date.now() - 3500000 },
    ],
  },
  {
    id: 2,
    participants: ["alice", "charlie"],
    messages: [
      { sender: "charlie", text: "Are you coming to the meeting?", timestamp: Date.now() - 7200000 },
      { sender: "alice", text: "Yes, I’ll be there.", timestamp: Date.now() - 7100000 },
    ],
  },
];

let conversationIdCounter = 3;

export async function getConversations(username) {
  return conversations
    .filter((conv) => conv.participants.includes(username))
    .map((conv) => ({
      id: conv.id,
      participants: conv.participants.filter((u) => u !== username).join(", "),
      lastMessage: conv.messages[conv.messages.length - 1]?.text || "",
      lastTimestamp: conv.messages[conv.messages.length - 1]?.timestamp || 0,
    }));
}

export async function getMessages(conversationId) {
  const conv = conversations.find((c) => c.id === conversationId);
  if (!conv) return [];
  return conv.messages;
}

export async function sendMessage(conversationId, sender, text) {
  const conv = conversations.find((c) => c.id === conversationId);
  if (!conv) throw new Error("Conversation not found");

  const message = { sender, text, timestamp: Date.now() };
  conv.messages.push(message);
  return message;
}

export async function createConversation(participants, initialMessage, sender) {
  const newConversation = {
    id: conversationIdCounter++,
    participants,
    messages: [],
  };

  if (initialMessage) {
    newConversation.messages.push({
      sender,
      text: initialMessage,
      timestamp: Date.now(),
    });
  }

  conversations.push(newConversation);
  return newConversation;
}