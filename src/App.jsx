import { Routes, Route } from "react-router-dom";
import HomePage from "./components/Homepage";
import Users from "./components/Users";
import UserTodos from "./components/UserTodos.jsx";
import NavBar from "./components/NavBar.jsx";
import NotFound from './components/NotFound.jsx'
import "./App.css";

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/users" element={<Users />} />
        <Route path="/user-todos/:userId" element={<UserTodos />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
