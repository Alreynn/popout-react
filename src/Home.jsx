import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./home.css";
import Chat from "./Chat.jsx"

const Home = () => {
    return (
        <main>
            <div className="middle">
                <p>Start chatting with yourself. We never save your chats.</p>
                <Link className="start" to="/chat">Start chatting</Link>
            </div>
        </main>
    );
};

export default Home;