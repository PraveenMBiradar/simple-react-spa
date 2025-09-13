import React from "react";
import Navbar from "../Components/Navbar";

export default function Python() {
    return (
        <>
            <Navbar />
            <div style={{ padding: "20px", lineHeight: "1.6" }}>
                <h3>Welcome to Python Section</h3>
                <p>
                    Python is a high-level, interpreted, and general-purpose programming language created by Guido van Rossum and first released in 1991. 
                    It emphasizes readability and simplicity, making it an excellent choice for beginners as well as professional developers.
                </p>
                <p>
                    Python supports multiple programming paradigms, including procedural, object-oriented, and functional programming. 
                    Its clean syntax and dynamic typing allow developers to write concise and expressive code quickly.
                </p>
                <p>
                    One of Python's biggest strengths is its vast standard library and active ecosystem of third-party packages, which cover everything 
                    from web development (Django, Flask) to data science (NumPy, pandas, TensorFlow) and automation (Selenium, PyAutoGUI).
                </p>
                <p>
                    Python is widely used in various domains like web development, scientific computing, artificial intelligence, machine learning, 
                    data analysis, automation, and scripting. Its cross-platform compatibility and strong community support have made it one of the 
                    most popular programming languages in the world.
                </p>
                <p>
                    Overall, Python is valued for its simplicity, versatility, and extensive resources, making it a go-to language for developers of all levels.
                </p>
            </div>
        </>
    );
}
