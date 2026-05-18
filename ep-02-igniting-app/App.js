import React from 'react';
import ReactDOM from 'react-dom/client';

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
root.render(multiSiblings);
