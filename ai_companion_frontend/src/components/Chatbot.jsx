import React, { useState } from 'react'
import AudioToggle from './AudioToggle';

function Chatbot() {
    const [input, setInput] = useState('')
    const [micOn, setMicOn] = useState(false)
    const [messages, setMessages] = useState([
        { sender: "bot", text: "Hello! How can I help you today?" }
    ])

    const sendMessage = async () => {
        if (!input.trim()) return;
        
        const userMessage = input
        setMessages((prev) => [...prev, {sender: 'user', text: userMessage}])
        setInput("");

        try{
            const response = await fetch("http://127.0.0.1:8000/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    user_id: "123",
                    user_message: userMessage
                })
            })

            if (!response.ok){
                const err = await response.text();
                throw new Error(err);
            }

            const data = await response.json();

            setMessages((prev) => [
                ...prev,
                { sender: "bot", text: data.agent_response },
            ]);
        } catch (error) {
            console.error("Chat API error:", error);
            setMessages((prev) => [
            ...prev,
            { sender: "bot", text: "Something went wrong. Try again." },
            ]);
        }

    }

    return (
        <div className="flex flex-col w-full max-w-md mx-auto h-[550px] border rounded-2xl shadow-lg bg-white">
            <div className="flex items-center justify-between px-4 py-3 border-b bg-blue-600 rounded-t-2xl">
                <h3 className="text-white font-semibold text-lg">
                AI Companion
                </h3>
                <AudioToggle checked={micOn} onChange={() => setMicOn(!micOn)}/>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 bg-gray-50">
                {messages.map((msg, idx) => (
                    <div
                    key={idx}
                    className={`px-4 py-2 rounded-2xl text-sm max-w-[75%] ${
                    msg.sender === "user"
                        ? "bg-blue-500 text-white self-end ml-auto"
                        : "bg-gray-200 text-black"
                    }`}>
                        {msg.text}
                    </div>
                ))}
            </div>
            <div className="flex gap-2">
                <input
                    type="text"
                    className="flex-1 border rounded-xl px-3 py-2"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    placeholder="Type a message..."
                />
                <button
                    onClick={sendMessage}
                    className="px-4 py-2 bg-blue-500 text-white rounded-xl"
                >Send</button>
            </div>
        </div>
    )
}

export default Chatbot