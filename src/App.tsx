import "./App.css";
import { ThemeContextProvider } from "./theme/ThemeContext";
import { ToDoListPage } from "./pages/ToDoListPage";

function App() {
  return (
    <ThemeContextProvider>
      <ToDoListPage/>
    </ThemeContextProvider>
  );
}

export default App;
