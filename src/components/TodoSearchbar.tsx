import { Button, TextField, useMediaQuery, useTheme } from "@mui/material";
import { Add } from "@mui/icons-material";
import type { Todo } from "./ToDoList";
import { useState } from "react";

interface TodoSearchbarProps {
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}

export default function TodoSearchbar({ setTodos }: TodoSearchbarProps) {
  const [input, setInput] = useState("");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleAdd = () => {
    const text = input.trim();
    if (!text) return;
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
      createAt: new Date(),
    };
    setTodos((prev) => {
      return isMobile ? [newTodo, ...prev] : [...prev, newTodo];
    });
    setInput("");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        gap: "8px",
        marginBottom: "20px",
        flexDirection: isMobile ? "column" : "row",
      }}
    >
      <TextField
        hiddenLabel
        id="filled-hidden-label-small"
        variant="outlined"
        size={isMobile ? "medium" : "small"}
        sx={{ flexGrow: 1 }}
        placeholder="Добавить новую задачу..."
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        value={input}
      />
      <Button
        variant="contained"
        color="primary"
        startIcon={<Add />}
        onClick={handleAdd}
      >
        Добавить
      </Button>
    </div>
  );
}
