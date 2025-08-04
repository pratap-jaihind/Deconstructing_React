import App from "./App";
import { render } from "./react-dom";
import React from "./react";

export function createElement(type, props, ...children) {
  const reactElement = {
    type,
    props: {
      ...props,
    },
  };
  if (children.length > 0) {
    reactElement.props.children = children;
  }
  return reactElement;
}

let states = [];
let stateIndex = 0;
export const useState = (initialValue) => {
  states[stateIndex] = states[stateIndex] || initialValue;
  const localIndex = stateIndex;
  console.log(states);
  const setState = (newValue) => {
    states[localIndex] = newValue;
    stateIndex = 0;
    render(<App />, document.getElementById("root"));
  };
  stateIndex++;
  return [states[localIndex], setState];
};

export default { createElement };
