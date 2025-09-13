import React from "react";
import Navbar from "../Components/Navbar";

export default function Welcome() {
    return (
        <>
            <Navbar />
            <div style={{ padding: "20px", lineHeight: "1.8", textAlign: "left" }}>
                <h3>Welcome to React</h3>
                
                <p>
                    React is an open-source JavaScript library developed by Facebook for building interactive and dynamic user interfaces. 
                    It is widely used for creating single-page applications where content updates dynamically without reloading the page.
                </p>

                <h4>Key Features of React:</h4>
                <ul>
                    <li>Components: Reusable building blocks of the UI.</li>
                    <li>JSX: Write HTML-like syntax inside JavaScript.</li>
                    <li>State: Stores dynamic data in a component.</li>
                    <li>Props: Read-only data passed from parent to child components.</li>
                    <li>Virtual DOM: Efficiently updates the real DOM.</li>
                    <li>Hooks: Functions like useState and useEffect for functional components.</li>
                    <li>React Router: Handles navigation between pages without reload.</li>
                </ul>

                <p>
                    Overall, React is popular for building fast, dynamic, and maintainable web applications. 
                    Its component-based architecture and rich ecosystem make it a top choice for developers.
                </p>
            </div>
        </>
    );
}
