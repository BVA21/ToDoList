import { useState } from "react";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import {
  Button,
  Checkbox,
  TableSortLabel,
  Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import type { Todo } from "./ToDoList";

interface TodoListTableProps {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

type Order = "asc" | "desc";

interface Data {
  createAt: string | number | Date;
  id: number;
  text: string;
  completed: boolean;
}

export default function TodoListTable({
  todos,
  onToggle,
  onDelete,
}: TodoListTableProps) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [order, setOrder] = useState<Order>("desc");
  const [orderBy, setOrderBy] = useState<keyof Data>("createAt");

  const handleChangePage = (_: unknown, newPage: number) => setPage(newPage);
  const handleChangeRowsPerPage = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(+e.target.value);
    setPage(0);
  };

  const handleSort = (property: keyof Data) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const sortedTodos = [...todos].sort((a, b) => {
    if (orderBy === "text") {
      const textA = a.text.toLowerCase();
      const textB = b.text.toLowerCase();
      return order === "asc"
        ? textA.localeCompare(textB)
        : textB.localeCompare(textA);
    }
    const dateA = new Date(a.createAt).getTime();
    const dateB = new Date(b.createAt).getTime();
    return order === "asc" ? dateA - dateB : dateB - dateA;
  });

  const pageTodos = sortedTodos.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Paper sx={{ width: "100%" }}>
      <TableContainer sx={{ height: 500 }}>
        <Table stickyHeader size="small" sx={{ tableLayout: "fixed" }}>
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox" sx={{ width: 50 }} />
              <TableCell>
                <TableSortLabel
                  active={orderBy === "text"}
                  direction={order}
                  onClick={() => handleSort("text")}
                >
                  Task
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ width: 160 }}>
                <TableSortLabel
                  active={orderBy === "createAt"}
                  direction={order}
                  onClick={() => handleSort("createAt")}
                >
                  CreateAt
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ width: 100 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {pageTodos.length > 0 ? (
              pageTodos.map((todo) => (
                <TableRow key={todo.id} hover>
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={todo.completed}
                      onChange={() => onToggle(todo.id)}
                    />
                  </TableCell>
                  <TableCell
                    sx={{
                      wordBreak: "break-word",
                      textDecoration: todo.completed ? "line-through" : "none",
                      opacity: todo.completed ? 0.6 : 1,
                    }}
                  >
                    {todo.text}
                  </TableCell>
                  <TableCell>
                    {new Date(todo.createAt).toLocaleString("ru-RU")}
                  </TableCell>
                  <TableCell align="center">
                    <Button
                      variant="outlined"
                      color="error"
                      startIcon={<DeleteIcon />}
                      onClick={() => onDelete(todo.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    fontSize={20}
                  >
                    Нет запланированных задач
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[10, 25, 100]}
        component="div"
        count={todos.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
}
