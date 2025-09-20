"use client";
import React, { useEffect, useRef, useState } from "react";
import { ArrowUp, Paperclip, Loader2, Copy, Trash2 } from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import AOS from "aos";
import "aos/dist/aos.css";

type Message = {
  chatid: string;
  id: number;
  text: string;
  sender: "user" | "AI";
  time: string;
};

const Main = () => {
  const [message, setMessage] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [disabled, setDisable] = useState(false);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: false, // animate every time elements appear
    });
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("chatMessages");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setMessage(parsed);
      } catch (err) {
        console.error("Failed to parse chat messages:", err);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("chatMessages", JSON.stringify(message));
    AOS.refresh(); // refresh AOS after new message
  }, [message]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const newMessage: Message = {
      chatid: uuidv4(),
      id: Date.now(),
      text,
      sender: "user",
      time: new Date().toLocaleTimeString(),
    };

    setMessage((prev) => [...prev, newMessage]);
    setInput("");
    setDisable(true);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      const data = await res.json();

      const aiMessage: Message = {
        id: Date.now() + 1,
        text: data.reply || "Something went wrong",
        sender: "AI",
        time: new Date().toLocaleTimeString(),
        chatid: "",
      };

      setMessage((prev) => [...prev, aiMessage]);
    } catch (err) {
      console.error("Error fetching AI reply:", err);
    } finally {
      setDisable(false);
      setLoading(false);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [message]);

  return (
    <div className="col-span-6 h-screen flex flex-col p-4 ">
      {/* Head section */}
      <div
        className="rounded flex items-center justify-between"
        data-aos="fade-down"
      >
        <span className="text-2xl font-bold">Summify</span>
        <span className="text-sm font-extralight lg:block hidden">
          Saved Memory Full
        </span>
        <button
          onClick={() => {
            localStorage.removeItem("chatMessages");
            setMessage([]);
          }}
          className="p-1 rounded cursor-pointer"
          title="Clear Chat"
        >
          <Trash2 size={16} />
        </button>
      </div>

      {/* Chat container */}
      <div className="flex-1 flex items-center justify-center overflow-y-auto">
        <div className="w-full max-w-3xl h-full p-2 pt-36">
          <div
            className="font-semibold text-xl md:text-2xl"
            data-aos="zoom-in"
          >
            Hello there!
          </div>
          <div
            className="text-xl text-zinc-500 md:text-2xl"
            data-aos="zoom-in"
            data-aos-delay="200"
          >
            How can I help you today?
          </div>

          <div className="flex flex-col">
            {message.map((msg) => (
              <div
                key={msg.id}
                className={`my-1 p-3 max-w-[70%] flex flex-col gap-2.5 justify-center rounded whitespace-pre-line break-words ${
                  msg.sender === "user"
                    ? "bg-[#1e1e20] text-white self-end"
                    : "self-start"
                }`}
              >
                {msg.text}
                <button
                  onClick={() => navigator.clipboard.writeText(msg.text)}
                  className={`${
                    msg.sender === "AI" ? "" : "hidden"
                  } p-1 rounded cursor-pointer`}
                  title="Copy"
                >
                  <Copy size={14} />
                </button>
              </div>
            ))}

            {/* Loading indicator */}
            {loading && (
              <div
                className="flex items-center gap-2 text-sm text-gray-500 self-start my-2"
         
              >
                <Loader2 className="animate-spin w-4 h-4" />
                AI is typing...
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      {/* Input area */}
      <div
        className="flex items-center justify-center"

      >
        <div
          className="w-full max-w-3xl px-5 pt-2 pb-5 mb-3 overflow-hidden p-3 
          rounded-xl border transition-all duration-200 border-border bg-background 
          shadow-xs focus-within:border-border hover:border-muted-foreground/50"
        >
          <textarea
            id="msg"
            disabled={disabled}
            className="
            flex w-full grow resize-none p-2
            rounded-none bg-transparent text-sm placeholder:text-muted-foreground
            outline-none ring-0 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0
            border-none shadow-none
            [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
            disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Send a message..."
            rows={2}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage(input);
              }
            }}
          />
          <div className="flex justify-between items-center mt-2">
            {/* Attachment icon */}
            <button className="p-2 rounded hover:bg-gray-100 cursor-pointer">
              <Paperclip size={15} />
            </button>

            {/* Send button */}
            <button
              onClick={() => {
                if (input.trim() !== "") {
                  sendMessage(input);
                }
              }}
              className="p-2 rounded-full bg-[#1e1e20] cursor-pointer text-white flex items-center justify-center disabled:opacity-50"
              disabled={disabled}
            >
              {loading ? (
                <Loader2 size={15} className="animate-spin" />
              ) : (
                <ArrowUp size={15} />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;
