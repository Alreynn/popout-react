import React, { useState, useRef } from "react";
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
    // Don't ask me how these works, I don't understand them much yet.
    const [typedMsg, setTyped] = useState('');
    const [message, setMsg] = useState([]);
    const [isEmpty, setIsEmpty] = useState(false);
    const hasClicked = useRef(false);
    const SendMsg = (event) => { setTyped(event.target.value) }
    const HandleMsg = () => {
        if (typedMsg.trim() !== '') {
            setMsg([...message, typedMsg]); // I don't understand this one, "why if the 3 dot is deleted, the message won't 'crop'?"
            setTyped('');
            window.scrollTo(0, document.body.scrollHeight);
        } else { // if true
            if (!hasClicked.current) {
                setIsEmpty(true);
                hasClicked.current = true;
                setTimeout(() => {
                    setIsEmpty(false);
                    hasClicked.current = false;
                }, 4600);
            }
        }
    }
    document.addEventListener("scroll", () => {
        const main = document.querySelector("main");
        main.classList.add('bottomSpaceout');
    })

    return (
        <>
            <Header />
            <main>
                <p className="messageEncrypt">Type out everything you want, no limitations.</p>
                {message.map((item) => {
                    return (
                        <p className="message">{item}</p>
                    );
                })}
            </main>
            {isEmpty ? <p className="alert">Type out your message first.</p> : ''}
            <div className="inputandsend">
                <textarea className="textInput" value={typedMsg} onChange={SendMsg} placeholder="Type anything..."></textarea>
                <button className="textSubmit" onClick={HandleMsg}>›</button>
            </div>
        </>
    )
}
export default Chat;