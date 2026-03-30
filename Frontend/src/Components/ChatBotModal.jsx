import { useState, useEffect, useRef } from "react";
import axios from "axios";

const ChatBotModal = () => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const modalRef = useRef(null);
  const chatRef = useRef(null);

  const token = localStorage.getItem("token");

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target) &&
        !event.target.closest(".chatbot-button")
      ) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  // Auto scroll to bottom
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!message.trim() || loading) return;

    const updatedMessages = [...messages, { sender: "user", text: message }];
    setMessages(updatedMessages);
    setLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/chat",
        { question: message },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      setMessages([
        ...updatedMessages,
        {
          sender: "bot",
          text: res.data.answer || "No response",
        },
      ]);
    } catch (err) {
      setMessages([
        ...updatedMessages,
        { sender: "bot", text: "Server error. Please try again." },
      ]);
    }

    setLoading(false);
    setMessage("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(true)}
        className="chatbot-button fixed bottom-6 right-6 
        bg-[var(--accent-primary)] text-[#0A0D14]
        w-14 h-14 rounded-full shadow-[0_0_20px_var(--accent-glow)]
        flex items-center justify-center text-xl 
        hover:scale-110 transition z-50 border border-white/10"
      >
        💬
      </button>

      {open && (
        <div
          ref={modalRef}
          className="fixed bottom-20 right-6 
          w-[420px] h-[520px] max-w-[95vw] max-h-[80vh]
          card !p-0 overflow-hidden flex flex-col 
          z-50"
        >
          {/* Header */}
          <div
            className="flex justify-between items-center 
          bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)]
          text-[var(--accent-primary)] px-4 py-3 font-semibold"
          >
            <span>Ajinkya Infotech Bot</span>

            <button
              onClick={() => setOpen(false)}
              className="hover:scale-110 transition"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div
            ref={chatRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 bg-[var(--bg-base)]"
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`p-3 rounded-lg max-w-[75%] text-sm shadow-md ${
                  msg.sender === "user"
                    ? "bg-[var(--accent-primary)] text-[#0A0D14] ml-auto font-medium"
                    : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                }`}
              >
                {msg.text}
              </div>
            ))}

            {/* Loader */}
            {loading && (
              <div className="bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--accent-primary)] p-3 rounded-lg w-fit shadow-md flex items-center gap-1 font-medium text-sm">
                <span>Thinking</span>
                <span className="animate-bounce">.</span>
                <span className="animate-bounce delay-100">.</span>
                <span className="animate-bounce delay-200">.</span>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="flex border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
            <input
              type="text"
              className="flex-1 p-3 outline-none text-sm bg-transparent text-[var(--text-primary)] border-none"
              placeholder="Start typing..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyPress}
            />

            <button
              onClick={sendMessage}
              disabled={loading}
              className="bg-[var(--accent-primary)] text-[#0A0D14] px-5 m-1 rounded hover:opacity-90 transition font-medium disabled:opacity-50"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBotModal;