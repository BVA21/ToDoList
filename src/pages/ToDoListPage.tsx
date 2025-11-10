import { Header, ToDoList, Footer } from "../components"
import { Box } from "@mui/material";


export const ToDoListPage = () => {

  return(
    <Box
      sx={{
        height: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.default",
        overflow: "auto",
      }}
    >
      <Header />
      <ToDoList />
      <Footer />
    </Box>
  )
}

