const heading = React.createElement(
  "h1",
  { id: "heading", xyz: "abc", className: "container" },
  "Hello from React!",
); //simple react element
console.log(heading); // returns a react element object: heading
// {
//   type: 'h1',
//   props: {
//     id: 'heading',
//     xyz: 'abc',
//     className: 'container',
//     children: 'Hello from React!'
//   }
// }

/**
 * Nested React Elements:
 * <div id="parent">
 *   <div id="child">
 *     <h1>Hello from React!</h1>
 *   </div>
 * </div>
 */

const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement(
    "div",
    { id: "child" },
    React.createElement("h1", { id: "heading" }, "Hello from Child!"),
  ),
);
console.log(parent);

/** Nested React Siblings Elements:
 * <div id="siblings">
 *   <div id="siblings-container">
 *     <h1>Hello from Heading 1!</h1>
 *     <h2>Hello from Heading 2!</h2>
 *   </div>
 * </div>
 */
const siblings = React.createElement(
  "div",
  { id: "siblings" },
  React.createElement("div", { id: "siblings-container" }, [
    React.createElement("h1", {}, "Hello from Heading 1!"),
    React.createElement("h2", {}, "Hello from Heading 2!"),
  ]),
);
console.log(siblings);

/** Multi-nesting React Siblings Elements:
 * <div id="multiSiblings">
 *   <div id="child1">
 *     <p>Line 1</p>
 *     <p>Line 2</p>
 *   </div>
 *   <div id="child2">
 *     <p>Line 3</p>
 *     <p>Line 4</p>
 *   </div>
 * </div>
 */
const multiSiblings = React.createElement("div", { id: "multiSiblings" }, [
  React.createElement("div", { id: "child1" }, [
    React.createElement("p", {}, "Line 1"),
    React.createElement("p", {}, "Line 2"),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement("p", {}, "Line 3"),
    React.createElement("p", {}, "Line 4"),
  ]),
]);
console.log(multiSiblings);

/**
 * root.render() will overwrite the last react element with new one, so to render all react element wrap them in a container and render that container
 */
const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(heading); // render method coverts the react element object to a dom element(h1 tag) and appends it to the root element
root.render(parent); // nested react elements
root.render(siblings);
root.render(multiSiblings);
