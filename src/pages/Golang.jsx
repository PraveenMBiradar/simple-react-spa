import React from "react";
import Navbar from "../Components/Navbar";

export default function Golang() {
    return (
        <>
            <Navbar />
            <div style={{ padding: "20px", lineHeight: "1.6" }}>
                <h3>Welcome to Golang Section</h3>
                <p>
                    Golang, also known as Go, is an open-source programming language developed by Google in 2007 and released publicly in 2009. 
                    It is designed for simplicity, efficiency, and strong performance, making it ideal for building scalable software, 
                    cloud services, and concurrent applications.
                </p>
                <p>
                    Go is statically typed and compiled, which means it checks types at compile-time, leading to fewer runtime errors and 
                    faster execution. Its syntax is clean and easy to read, inspired by the C programming language, but with modern features 
                    like garbage collection and memory safety.
                </p>
                <p>
                    One of Go's standout features is its built-in support for concurrency using goroutines and channels. This allows developers 
                    to easily write programs that perform multiple tasks simultaneously, which is particularly useful for web servers, 
                    network applications, and data processing pipelines.
                </p>
                <p>
                    Go has a strong standard library, excellent tooling like `go fmt` for formatting, and a growing ecosystem of libraries and 
                    frameworks. It has become popular for backend development, cloud computing, DevOps tools, and even microservices architecture.
                </p>
                <p>
                    Overall, Go is valued for its simplicity, performance, and reliability, making it a favorite choice for developers looking 
                    for a modern systems programming language.
                </p>
            </div>
        </>
    );
}
