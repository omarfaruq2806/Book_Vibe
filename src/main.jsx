import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import {  RouterProvider } from "react-router";
import { Router } from "./routes/Router";
import BookProvider from "./context/BookContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BookProvider>
      <RouterProvider router={Router} />
    </BookProvider>
  </StrictMode>
);
