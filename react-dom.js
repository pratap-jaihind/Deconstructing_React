export function render(reactElement, rootElement) {
  function createDOMElement(reactElement) {
    if (reactElement == null) return document.createTextNode("");

    if (typeof reactElement.type === "function") {
      return createDOMElement(reactElement.type(reactElement.props));
    }

    if (Array.isArray(reactElement)) {
      return reactElement.map((el) => createDOMElement(el));
    }

    if (typeof reactElement === "string" || typeof reactElement === "number") {
      return document.createTextNode(String(reactElement));
    }

    const { type, props } = reactElement;
    const DOMElement = document.createElement(type);

    if (props) {
      Object.entries(props).forEach(([key, value]) => {
        if (key === "style" && typeof value === "object") {
          Object.entries(value).forEach(([styleKey, styleValue]) => {
            DOMElement.style[styleKey] = styleValue;
          });
        } else if (key === "className") {
          DOMElement.className = value;
        } else if (key !== "children") {
          DOMElement[key] = value;
        }
      });

      props.children?.forEach((child) => {
        if (child == null) return;
        if (Array.isArray(child)) {
          DOMElement.append(...child.map((el) => createDOMElement(el)));
        } else if (typeof child.type === "string") {
          DOMElement.append(createDOMElement(child));
        } else {
          const textNode = document.createTextNode(child);
          DOMElement.append(textNode);
        }
      });
    }

    return DOMElement;
  }

  const DOMElement = createDOMElement(reactElement);
  rootElement.innerHTML = ""; // Clear previous content
  if (Array.isArray(DOMElement)) {
    rootElement.append(...DOMElement);
  } else {
    rootElement.append(DOMElement);
  }
}

export default {
  render,
};
