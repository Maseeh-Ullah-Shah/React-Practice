let root = document.querySelector("#root")

const h1 = React.createElement("h1",{},"Hello i am React");

ReactDOM.createRoot(root).render(h1);
console.log(h1);
