import { useState, useEffect } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Todos from "./components/Todos";
import AddTodo from "./components/AddTodo";
import About from "./components/About";

import {
  Routes,
  Route
} from "react-router-dom";

function App() {

  let initTodo;

  if (localStorage.getItem("todos") === null) {

    initTodo = [
      {
        sno: 1,
        title: "Go to Gym",
        desc: "Go to gym every morning."
      },
      {
        sno: 2,
        title: "Learn React",
        desc: "Complete React Tutorial."
      }
    ];

  }
  else {

    initTodo = JSON.parse(localStorage.getItem("todos"));

  }

  const [todos, setTodos] = useState(initTodo);

  const onDelete = (todo) => {

    setTodos(
      todos.filter((e) => {
        return e !== todo;
      })
    );

  };

  const addTodo = (title, desc) => {

    let sno;

    if (todos.length === 0) {

      sno = 1;

    }
    else {

      sno = todos[todos.length - 1].sno + 1;

    }

    const myTodo = {

      sno: sno,
      title: title,
      desc: desc

    };

    setTodos([...todos, myTodo]);

  };

  useEffect(() => {

    localStorage.setItem(
      "todos",
      JSON.stringify(todos)
    );

  }, [todos]);

  return (

    <>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={
            <>
              <AddTodo addTodo={addTodo} />

              <Todos
                todos={todos}
                onDelete={onDelete}
              />
            </>
          }
        />

        <Route
          path="/about"
          element={<About />}
        />

      </Routes>

    </>

  );

}

export default App;