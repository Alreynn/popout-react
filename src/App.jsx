import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Chat from "./Chat";

const Header = () => {
    return (
        <header>
            <b><Link to="/">Popout!</Link></b>
            <p>X</p>
        </header>
    );
};

const App = () => {
    return (
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/chat" element={<Chat />} />
            </Routes>
        </BrowserRouter>
    );
};

export default App;
