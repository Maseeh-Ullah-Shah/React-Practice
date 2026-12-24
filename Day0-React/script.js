// const ul = React.createElement("ul", {}, [
//   React.createElement("li",{},"HTML"),
//   React.createElement("li",{},"CSS"),
//   React.createElement("li",{},"JavaScript"),

// ]);
// const div = React.createElement("div",{},[
//   React.createElement("h2",{},"Maseeh Ullah Shah"),
//   React.createElement("p",{},"Web Development."),
//   React.createElement("p",{},"HTML,CSS,JavaScript")
// ])

//Final Challenge.
// const div = React.createElement("div",{},[
//   React.createElement("h1",{key:"heading"},"Maseeh Ullah Shah."),
//   React.createElement("p",{key:"role"},"Full Stack Web Developer Learner."),
//   React.createElement("button",{key:"contact"},"Contact Me")
// ])
// const RealDomElement = document.getElementById("root");
// const rootReact = ReactDOM.createRoot(RealDomElement);
// rootReact.render(div)

//Product Card
// const div = React.createElement("div", { key: "product-card" }, [
//   React.createElement("h2", { key: "ProductTitle" }, "Wireless HeadPhones"),
//   React.createElement(
//     "p",
//     { key: "productDescription" },
//     "Premium wireless headphones with clear sound.",
//   ),
//   React.createElement("h3", { key: "price", className: "price" }, "$49.99"),
//   React.createElement("span", { key: "stockStatus" }, "In Stock"),
//   React.createElement(
//     "button",
//     { key: "cart", className: "add-to-cart", type: "button" },
//     "Add to Cart",
//   ),
// ]);

// const RealDomElement = document.getElementById("root");
// const rootOfReact = ReactDOM.createRoot(RealDomElement);
// rootOfReact.render(div);

//To show MUltiple cards.
const products = [
  //product-1
  React.createElement("div", { key: "product-1" }, [
    React.createElement("h1", { key: "product-name" }, "Wireless HeadPhones"),
    React.createElement(
      "p",
      { key: "Product-description" },
      "Premium wireless Headphoes",
    ),
    React.createElement("p", { key: "Price" }, "$49.99"),
    React.createElement(
      "button",
      { type: "button", key: "add-to-cart" },
      "Add to Cart",
    ),
  ]),
  //product-2
  React.createElement("div", { key: "product-2" }, [
    React.createElement("h1", { key: "product-name" }, "IPhone 17 ProMax"),
    React.createElement(
      "p",
      { key: "Product-description" },
      "IPhone new proMax 17",
    ),
    React.createElement("p", { key: "Price" }, "$469.99"),
    React.createElement(
      "button",
      { type: "button", key: "add-to-cart" },
      "Add to Cart",
    ),
  ]),
  //product-3
  React.createElement("div", { key: "product-3" }, [
    React.createElement("h1", { key: "product-name" }, "HP Laptop"),
    React.createElement(
      "p",
      { key: "Product-description" },
      "Premium New Laptop",
    ),
    React.createElement("p", { key: "Price" }, "$150.99"),
    React.createElement(
      "button",
      { type: "button", key: "add-to-cart" },
      "Add to Cart",
    ),
  ])
];

const RealDomElement = document.getElementById("root");
const rootOfReact = ReactDOM.createRoot(RealDomElement);
rootOfReact.render(products)
