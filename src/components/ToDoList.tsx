import { useState } from "react";
import {
  Box,
  Container,
  IconButton,
  Paper,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import TodoListTable from "./TodoListTable";
import TodoSearchbar from "./TodoSearchbar";
import DeleteIcon from "@mui/icons-material/Delete";

export interface Todo {
  createAt: Date;
  id: number;
  text: string;
  completed: boolean;
}

export default function ToDoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleToggle = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDelete = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return (
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        mt: "64px",
        mb: "41px",
        overflowY: "auto",
        display: "flex",
        alignItems: isMobile ? "baseline" : "center",
      }}
    >
      <Container style={{ padding: isMobile ? 0 : 20 }}>
        <Box
          component="img"
          src="/logo.png"
          alt="Todo Icon"
          sx={{
            width: isMobile ? "200px" : "400px",
            maxWidth: "100%",
            margin: "0 auto",
            display: "block",
          }}
        />
        <Paper
          sx={{
            p: isMobile ? 2 : 4,
            borderRadius: 4,
            boxShadow: 3,
            backgroundColor: theme.palette.background.paper,
            color: theme.palette.text.primary,
          }}
        >
          {/* Search bar */}
          <TodoSearchbar setTodos={setTodos} />

          {/* Todo list */}
          {isMobile ? (
            todos.length > 0 ? (
              todos.map((todo) => (
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      borderTop: `1px solid ${theme.palette.divider}`,
                      padding: "4px 0",
                      gap: 10,
                    }}
                    key={todo.id}
                    onClick={() => handleToggle(todo.id)}
                  >
                    <Typography
                      variant="h6"
                      align="left"
                      sx={{
                        mt: 1,
                        mb: 0.25,
                        textDecoration: todo.completed
                          ? "line-through"
                          : "none",
                        wordBreak: "break-word",
                        opacity: todo.completed ? 0.6 : 1,
                        lineHeight: 1.5,
                        flexGrow: 1,
                      }}
                    >
                      {todo.text}
                    </Typography>
                    <IconButton
                      onClick={() => handleDelete(todo.id)}
                      sx={{
                        display: "block",
                        margin: "0 auto",
                        color: theme.palette.error.main,
                      }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </div>
                  <Typography
                    variant="body2"
                    align="left"
                    color="text.secondary"
                    mb={1}
                  >
                    {todo.createAt.toLocaleString()}
                  </Typography>
                </div>
              ))
            ) : (
              <Typography
                variant="body2"
                color="text.secondary"
                fontSize={20}
                sx={{ mt: 4, mb: 4 }}
              >
                Нет запланированных задач
              </Typography>
            )
          ) : (
            <TodoListTable
              todos={todos}
              onDelete={handleDelete}
              onToggle={handleToggle}
            />
          )}
        </Paper>
      </Container>
    </Box>
  );
}
