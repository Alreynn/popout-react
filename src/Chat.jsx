import React from "react";
import "./chat.css";

const Chat = () => {
    return (
        <main>
            <p className="messageEncrypt">Type out everything you want, no limitations.</p>
            <p className="message">Hello!!!</p>
            <div className="inputandsend">
                <textarea id="textInput" placeholder="Type anything..."></textarea>
                <button id="textSubmit">=</button>
            </div>
        </main>
    )
}
export default Chat;