import React from "react";

function Header({ scrollToFooter }) {
    return (
        <header className="header">
            <h2>My Shop</h2>
            <button onClick={scrollToFooter}>Scroll To Footer</button>
        </header>
    );
}

export default Header;