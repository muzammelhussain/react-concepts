import { useState } from "react";

export default function Buttons() {
  return (
    <div>
      <Button1 name="first"></Button1>
      <Button2 name="second"></Button2>
      <Button3></Button3>
      <InputBox></InputBox>
      <Button4></Button4>
      <List></List>
    </div>
  );
}

// 1. Inline Event Handler (inline function)

// You can directly put an arrow function inside the event handler.

function Button1(props) {
  return (
    <button onClick={() => alert("Button 1 Clicked! by using arrow function")}>
      Click Me 1{props.name}
    </button>
  );
}

// 2. Function Reference (best practice)

// Pass a function reference to the event handler.

function Button2({ name }) {
  function handleClick() {
    alert("Button 2 Clicked! by using function reference");
  }

  return <button onClick={handleClick}>Click Me 2 {name}</button>;
}

// 3. Event Object (event)

// React passes an event object automatically.

function InputBox() {
  function handleChange(event) {
    console.log("Value:", event.target.value);
  }

  return <input type="text" onChange={handleChange} />;
}

// 4. Passing Arguments to Event Handlers

// Sometimes you need to pass data to a handler.
// You wrap it in an arrow function.

const handleAdd = (num) => {
  const newNum = num + 5;
  alert(newNum);
};

function Button3() {
  return <button onClick={() => handleAdd(23)}>Click Add 5</button>;
}

// 5. Using State with Events

// Events often update state.

function Button4() {
  const [count, setCount] = useState(0);
  function increase() {
    setCount(count + 1);
  }

  return (
    <div className="">
      <h1>Count : {count}</h1>
      <button onClick={increase}>Click me 4</button>
    </div>
  );
}

// 6. Handling Events for Multiple Items

// You can pass different arguments using .map().

function List() {
  const items = ["apple", "bannna", "anar", "orange"];

  function handleClick(item) {
    alert(`You clicked ${item}`);
  }

  return (
    <div className="card2 ">
      <ul>
        {items.map((item) => (
          <li onClick={() => handleClick(item)}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
