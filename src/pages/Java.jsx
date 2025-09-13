import React from "react";
import Navbar from "../Components/Navbar";

export default function Java() {
    return (
        <>
            <Navbar />
            <div style={{ padding: "20px", lineHeight: "1.6" }}>
                <h3>Welcome to Java Section</h3>
                <p>
                    Java is a high-level, class-based, object-oriented programming language that was developed by Sun Microsystems and released in 1995. 
                    It is designed to be platform-independent, meaning programs written in Java can run on any device that has the Java Virtual Machine (JVM) installed.
                </p>
                <p>
                    Java's “write once, run anywhere” philosophy has made it a popular choice for building web applications, enterprise software, mobile apps, 
                    and large-scale systems. Its syntax is influenced by C and C++, making it familiar to programmers with a background in these languages.
                </p>
                <p>
                    One of Java's key features is its strong object-oriented principles, which encourage modular, reusable, and maintainable code. 
                    It also provides automatic memory management through garbage collection, helping reduce memory leaks and improve performance.
                </p>
                <p>
                    Java has a rich standard library, extensive frameworks (like Spring and Hibernate), and a vibrant ecosystem that supports development 
                    in multiple domains, including web applications, mobile applications (Android), cloud services, and enterprise solutions.
                </p>
                <p>
                    Overall, Java is known for its reliability, portability, and scalability, making it one of the most widely used programming languages in the world.
                </p>
            </div>
        </>
    );
}
