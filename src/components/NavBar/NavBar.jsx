import React, { useState } from 'react';

const NavBar = () => {
    const [tab, setTab] = useState("models");
    return (
        <div>
            Nav Bar
            <div>{tab}</div>
            {/* <button onClick={() => setTab("cart")}>Click me</button> */}
        </div>
    );
};

export default NavBar;