import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import NavigationBar from './component/Navbar';
import { BookProvider } from './Context/BookContext';
import Home from "./Pages/Home";
import AddBook from "./Pages/AddBook";
import EditBooks from "./Pages/EditBooks";
import ViewBook from "./Pages/ViewBooks";

function App() {
  return (
    <BookProvider>
      <Router>
        <NavigationBar />
        <div className="container mt-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<AddBook />} />
            <Route path="/edit/:id" element={<EditBooks />} />
            <Route path="/view/:id" element={<ViewBook />} />
          </Routes>
        </div>
      </Router>
    </BookProvider>
  );
}

export default App;
