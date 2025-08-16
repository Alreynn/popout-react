import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./home.css";
import Chat from "./Chat.jsx"

const Header = () => {
    return (
        <header>
            <b><Link to="/">Popout!</Link></b>
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" />
        </header>
    );
};
const Home = () => {
    return (
        <>
            <Header />
            <main>
                <div className="middle">
                    <p>Start chatting with yourself. We never save your chats.</p>
                    <Link className="start" to="/chat">Start chatting</Link>
                </div>
            </main>
        </>
    );
};

export default Home;