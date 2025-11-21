// server import
const express = require("express");
const port = 7000;

// server create/store
const app = express();

// setup
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

// temporary data store
let todoList = [
  {
    id: 1,
    task: "Buy groceries",
    status: "Pending"
  },
  {
    id: 2,
    task: "Complete assignment",
    status: "Done"
  },
  {
    id: 3,
    task: "Go for a walk",
    status: "Pending"
  }
];

// Home route - display all todos
app.get("/", (req, res) => {
  res.render("data", {
    todos: todoList
  });
});

// Insert new task
app.post("/insertData", (req, res) => {
  const { id, task, status } = req.body;

  const obj = {
    id: parseInt(id),
    task,
    status
  };

  todoList.push(obj);
  console.log("✅ Task Added...");
  res.redirect("/");
});

// Delete task
app.get("/deleteData", (req, res) => {
  const id = parseInt(req.query.id);
  todoList = todoList.filter((todo) => todo.id !== id);

  console.log("🗑️ Task Deleted...");
  res.redirect("/");
});

// Load update form
app.get("/updateData", (req, res) => {
  const id = parseInt(req.query.id);
  const result = todoList.find((todo) => todo.id === id);

  res.render("edit", {
    todo: result
  });
});

// Update task
app.post("/updateData", (req, res) => {
  const { id, task, status } = req.body;

  todoList = todoList.map((todo) => {
    if (todo.id === parseInt(id)) {
      return { ...todo, task, status };
    }
    return todo;
  });

  console.log("📝 Task Updated...");
  res.redirect("/");
});

// server start
app.listen(port, (err) => {
  if (err) {
    console.log("❌ Server not started!");
    return;
  }

  console.log("🚀 Server is running on port", port);
  console.log(`👉 http://localhost:${port}`);
});
