import React, { useEffect, useState } from "react";
import {
  getConversations,
  getMessages,
  sendMessage,
  createConversation,
} from "../api/messagingAPI";

import "../styles/Messaging.css"

export default function Messaging() {
  const currentUser = "alice"; // Mock current user
  const [conversations, setConversations] = useState([]);
  const [activeConvId, setActiveConvId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  // Load inbox conversations
  useEffect(() => {
    async function loadConversations() {
      const convs = await getConversations(currentUser);
      setConversations(convs);
    }
    loadConversations();
  }, []);

  // Load messages for active conversation
  useEffect(() => {
    async function loadMessages() {
      if (activeConvId) {
        const msgs = await getMessages(activeConvId);
        setMessages(msgs);
      }
    }
    loadMessages();
  }, [activeConvId]);

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;
    await sendMessage(activeConvId, currentUser, newMessage.trim());
    const msgs = await getMessages(activeConvId);
    setMessages(msgs);
    setNewMessage("");
  };

  const handleSelectConversation = (convId) => {
    setActiveConvId(convId);
  };

  return (
    <div className="messaging-container">
      <div className="inbox">
        <h3>Inbox</h3>
        {conversations.map((conv) => (
          <div
            key={conv.id}
            className={`conversation-item ${
              conv.id === activeConvId ? "active" : ""
            }`}
            onClick={() => handleSelectConversation(conv.id)}
          >
            <strong>{conv.participants}</strong>
            <p className="preview">{conv.lastMessage}</p>
          </div>
        ))}
      </div>

      <div className="chat-window">
        {activeConvId ? (
          <>
            <div className="messages">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`message ${
                    msg.sender === currentUser ? "sent" : "received"
                  }`}
                >
                  <strong>{msg.sender}: </strong>
                  <span>{msg.text}</span>
                </div>
              ))}
            </div>
            <div className="send-message">
              <input
                type="text"
                placeholder="Type a message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />
              <button onClick={handleSendMessage}>Send</button>
            </div>
          </>
        ) : (
          <p className="no-chat">Select a conversation to start chatting.</p>
        )}
      </div>
    </div>
  );
}