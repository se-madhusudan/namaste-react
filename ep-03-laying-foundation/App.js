import React from "react";
import ReactDOM from "react-dom/client";

// React Element using Core React => Object => HTML Element after render
const heading = React.createElement("h1", { id: "heading" }, "Namaste React");

// JSX - Help write HTML or XML-like syntax (JSX is not HTML in JS)

// JSX transpiled by Babel while bundling by Parcel -> then JS Engine Understand otherwise JS Engine can't understand JSX

// JSX => React.createElement => Object => HTML Element(render)
const jsxHeading = (
  <h1 id="heading" className="head" tabIndex="1">
    Namaste React using JSX 🚀
  </h1>
);

// React Component
// Class based component - old way
// Functional Component - New way (be good at this)

const headingNum = 2;

const Italic = () => (
  <i>H{headingNum}</i>
)

// const HeadingComponent = () => {
//   return <h2 className="heading">H2 using functional component</h2>
// }

// component composition -> using component inside component
const HeadingComponent = () => (
  <div id="container">
    <h2 className="heading"><Italic /> using functional component</h2>
  </div>
)

const root = ReactDOM.createRoot(document.querySelector("#root"));

root.render(heading);
root.render(jsxHeading);
root.render(<HeadingComponent />); // rendering react component
