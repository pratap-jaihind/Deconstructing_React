import { render } from "./react-dom";
import React from "./react";
import "./App.css";
import { useState } from "./react";

// function Card({ title, image, brand, price }) {
//   console.log(price);
//   return (
//     <div className="card">
//       <img src={image} alt="iphone" />
//       <div className="card-content">
//         <h3>{title}</h3>
//         <p>{brand}</p>
//         <p>
//           <b>${price}</b>
//         </p>
//       </div>
//     </div>
//   );
// }

// fetch("https://dummyjson.com/products")
//   .then((res) => res.json())
//   .then((data) => {
//     console.log(data);
//     render(
//       <div className="container">
//         {data.products.map((product) => {
//           return (
//             <Card
//               key={product.id}
//               title={product.title}
//               brand={product.brand}
//               price={product.price}
//               image={product.thumbnail}
//             />
//           );
//         })}
//       </div>,
//       document.getElementById("root")
//     );
//   });

const App = () => {
  const [count, setCount] = useState(0);
  const [count1, setCount1] = useState(0);

  return (
    <div>
      <h1
        style={{
          textAlign: "center",
          color: "green",
          cursor: "pointer",
          userSelect: "none",
        }}
        onclick={() => {
          setCount(count + 1);
        }}
      >
        {count}
      </h1>
      <h1
        style={{
          textAlign: "center",
          color: "green",
          cursor: "pointer",
          userSelect: "none",
        }}
        onclick={() => {
          setCount1(count1 + 1);
        }}
      >
        {count1}
      </h1>
    </div>
  );
};

export default App;

render(<App />, document.getElementById("root"));
