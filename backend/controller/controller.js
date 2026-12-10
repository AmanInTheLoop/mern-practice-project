import Todo from "../models/todo.js";

export const getItem = async (req, res) => {
  try {
    const todos = await Todo.find().populate("createdBy", "username");
    res.status(200).json({ message: "todos", todos });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: error.message });
  }
};

export const postItem = async (req, res) => {
  try {
    const { title, description } = req.body;

    const todo = await Todo.create({ title, description, createdBy: req.user.id });
    res.status(201).json({ message: "Todo Stored", todo });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: error.message });
  }
};

export const updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    const todo = await Todo.findByIdAndUpdate(
      id,
      { title, description },
      { new: true },
    );
    res.status(201).json({
      message: "todo updated",
      todo,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: error.message });
  }
};

export const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findByIdAndDelete(id);
    res.status(200).json({
      message: "Item is deleted..",
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      error: error.message,
    });
  }
};
