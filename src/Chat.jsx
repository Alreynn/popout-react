import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./chat.css";

const Header = () => {
    return (
        <header>
            <Link to="/">«</Link>
        </header>
    )
}
const Chat = () => {
    const [message, setMsg] = useState('');
    const sendMsg = (event) => {
        setMsg(event.target.value)
    }
    const handleMsg = () => {
        alert(message);
    }
    return (
        <>
            <Header />
            <main>
                <p className="messageEncrypt">Type out everything you want, no limitations.</p>
                <p className="message">Hello!!! This one is still in development, try to find out how to make it functional in React...</p>
            </main>
            <div className="inputandsend">
                <textarea id="textInput" onChange={sendMsg} placeholder="Type anything..."></textarea>
                <button id="textSubmit" onClick={handleMsg}>›</button>
            </div>
        </>
    )
}
export default Chat;